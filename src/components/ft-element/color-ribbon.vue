<!--
 * @Author: Liu
 * @Date: 2023-06-28 14:48:06
 * @LastEditTime: 2024-04-25 09:50:13
 * @LastEditors: Liu
 * @Description: 色带
 * @FilePath: \funcity-ide\src\components\ft-element\color-ribbon.vue
-->
<template>
  <div class="ribbon-list-content" ref="fillContent" @click="openRibbon">
    <ColorPicker
      ref="colorPicker"
      format="rgb"
      shape="square"
      :pure-color="pureColor"
      lang="ZH-cn"
      theme="gray"
      roundHistory
      disableAlpha
      disableHistory
      picker-type="chrome"
      @update:pureColor="handleChange"
    />
    <!-- </ColorPicker> -->
  </div>
</template>

<script setup>
import { ColorPicker } from 'vue3-colorpicker';
import { reactive, defineProps, onMounted, ref, computed, onBeforeUnmount, defineEmits } from 'vue';

const props = defineProps({
  modelValue: {
    type: Object
  }
});
// 当前选中的色带按钮
const activePoint = ref(0);
// 是否正在拖拽
const isDragging = ref(false);
// 色带
const colorPicker = ref();
// 色带容器
const fillContent = ref();
// currentColor
const currentColorBlock = ref('');
let extra = '';
const pointArr = reactive([]);
// const state = reactive({
//   sliderColor: null,
//   sliderContentRibbon: null,
//   sliderColorRibbon: null
// });

const sortPointArr = computed(() => {
  return [...pointArr].sort((a, b) => {
    return Number(a.percent) - Number(b.percent);
  });
});
const pureColor = ref();
const gradientColor = ref('');
const emits = defineEmits(['change', 'update:modelValue']);
const initId = (id) => {
  return String(Math.round(id * 100)).replace('.', '');
};
let sliderColor;
let sliderContent;
const colorMethod = {
  getGradientColor(divElement, percentage) {
    // 获取渐变条的计算样式
    const computedStyle = window.getComputedStyle(divElement);

    // 获取背景图像（渐变）
    const { backgroundImage } = computedStyle;

    // 如果没有背景图像返回空
    if (!backgroundImage || !backgroundImage.includes('linear-gradient')) {
      return null;
    }

    // 创建一个 canvas 元素
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    // 设置 canvas 的宽度和高度
    canvas.width = 100; // 计算百分比的宽度
    canvas.height = 1; // 高度可以是 1 像素，因为只关心颜色

    // 为 canvas 赋予渐变背景
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);

    // 解析渐变颜色
    const colors = colorMethod.extractColorsFromGradient(backgroundImage);
    colors.forEach((color, index) => {
      const position = (index / (colors.length - 1)) * 100; // 计算在渐变中的位置
      gradient.addColorStop(position / 100, color);
    });

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 获取百分比对应的颜色
    const x = Math.floor((percentage / 100) * canvas.width);
    const pixelData = ctx.getImageData(x, 0, 1, 1).data;

    // 返回颜色的 RGBA 格式
    return `rgba(${pixelData[0]}, ${pixelData[1]}, ${pixelData[2]}, ${pixelData[3] / 255})`;
  },
  // 辅助函数：从渐变字符串中提取颜色
  extractColorsFromGradient(gradientString) {
    const regex =
      /(rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+)?\))|#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})/g;
    const colors = [];
    let match;

    // eslint-disable-next-line no-cond-assign
    while ((match = regex.exec(gradientString)) !== null) {
      if (match[1]) {
        colors.push(match[1]);
      } else if (match[2]) {
        colors.push(colorMethod.hexToRgb(`#${match[2]}`));
      }
    }

    return colors;
  },

  // 辅助函数：将 hex 转换为 rgb
  hexToRgb(hex) {
    let r;
    let g;
    let b;

    // 处理 3 位数的 hex 颜色
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    }
    // 处理 6 位数的 hex 颜色
    else if (hex.length === 7) {
      r = parseInt(hex[1] + hex[2], 16);
      g = parseInt(hex[3] + hex[4], 16);
      b = parseInt(hex[5] + hex[6], 16);
    }

    return `rgb(${r}, ${g}, ${b})`; // 返回 rgb 格式的颜色
  }
};
// 色带按钮
const colorPoint = {
  // 根据id获取色带中的按钮
  getCurrentPoint(index) {
    return colorPicker.value.pickerRef.querySelector(`#point-${index}`);
  },
  // 设置色带中的按钮
  setPoint(index) {
    return `<div class="point" id="point-${index}" title="单击修改，右键删除"></div>`;
  },
  addPoint() {
    const { event } = window;
    const percent = (event.offsetX / sliderContent.offsetWidth).toFixed(2);
    // 判断当前percent是否已存在于pointArr中
    if (pointArr.some((item) => item.percent === percent)) return;
    const id = initId(percent);
    extra += colorPoint.setPoint(id);
    sliderContent.innerHTML = extra;

    const color = colorMethod.getGradientColor(sliderColor, percent * 100);
    pointArr.push({ id, percent, color });
    // colorPoint.initPoint(mouseAction.onMouseDown);
  },
  // 删除色带中的按钮
  deletePoint(id) {
    // 删除色带中的缺失颜色的按钮
    const point = sliderContent.querySelector(`#point-${id}`);
    const points = sliderContent.querySelectorAll('.point');
    if (points.length <= 2) return;
    if (point) point.remove();
    // 删除sortPointArr中id对应的元素
    const index = pointArr.findIndex((item) => item.id === id);
    pointArr.splice(index, 1);
    // 重新赋值extra为sliderContent中的内容
    extra = sliderContent.innerHTML;
    // 重新赋值activePoint
    activePoint.value = pointArr[0].id;
  },
  // 色带按钮初始化
  initPoint(callback) {
    const { pickerRef } = colorPicker.value;
    const fillSliderContent = pickerRef.querySelector('.vc-chrome-colorPicker');
    if (!fillSliderContent) return;
    fillSliderContent.prepend(sliderColor);
    sortPointArr.value.forEach((item) => {
      if (item.color) {
        const point = pickerRef.querySelector(`#point-${item.id}`);
        if (!point) return;
        point.style.background = item.color;
        // 点击色带中的按钮
        point.addEventListener('mousedown', () => callback(item.id));
        // 初始化色带状态
        point.style.left = `calc(${Number(item.percent) * 100}% - 8px)`;
      } else {
        colorPoint.deletePoint(item.id);
      }
    });
  },
  // 颜色赋值
  setCurrentColor(currentColor) {
    let colorArr = '';
    const emitColor = currentColor.reduce((accumulator, currentValue) => {
      colorArr += ` ,${currentValue.color} ${Number(currentValue.percent * 100).toFixed(0)}%`;
      accumulator[Number(currentValue.percent).toFixed(2)] = currentValue.color;
      return accumulator;
    }, {});
    currentColorBlock.value = `linear-gradient(90deg${colorArr})`;
    return { colorArr, emitColor };
  },
  // 设置弹出窗口颜色条
  setSliderColor() {
    const { colorArr } = colorPoint.setCurrentColor(sortPointArr.value);
    sliderColor.style.background = `linear-gradient(90deg${colorArr})`;
  },
  // 设置色带
  setBGColor(emit) {
    const { colorArr, emitColor } = colorPoint.setCurrentColor(sortPointArr.value);
    if (sliderColor) sliderColor.style.background = `linear-gradient(90deg${colorArr})`;
    gradientColor.value = `linear-gradient(90deg${colorArr})`;
    if (emit && colorPicker.value?.pickerRef.querySelector('.vc-colorpicker--container')) {
      emits('change', emits('update:modelValue', emitColor));
    }
  }
};
// 鼠标动作
const mouseAction = {
  // 获取当前鼠标所在的point
  onMouseDown(item) {
    const points = document.querySelectorAll('.point');
    // 判断当前points是否有被选中
    for (let i = 0; i < points.length; i += 1) {
      if (points[i].classList.contains('active')) {
        points[i].classList.remove('active');
      }
    }
    const point = colorPoint.getCurrentPoint(item);
    // point设置选中
    point.classList.add('active');
    activePoint.value = item;
    isDragging.value = true;
    // 在pointArr中查找id为activePoint.value的数据颜色
    pureColor.value = pointArr.find((key) => key.id === activePoint.value).color;
  },
  // 按钮移动
  onButtonMove(event) {
    if (isDragging.value) {
      const rect = colorPicker.value.pickerRef
        .querySelector('.slider-content-ribbon')
        .getBoundingClientRect();
      const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width));

      const percent = Number((x / rect.width).toFixed(2));
      if (percent < 0 || percent > 1) return;
      colorPoint.getCurrentPoint(activePoint.value).style.left =
        percent === 0 ? `0px` : `calc(${percent * 100}% - 16px)`;
      pointArr.find((item) => item.id === activePoint.value).percent = percent;
    }
  },
  onMouseUp() {
    if (isDragging.value) {
      colorPoint.setBGColor(true);
      isDragging.value = false;
    }
  },
  initMouseEvent() {
    // 拖拽
    document
      .querySelector('body')
      .addEventListener('mousemove', (event) => mouseAction.onButtonMove(event));
    // 完成拖拽动作
    document.querySelector('body').addEventListener('mouseup', () => mouseAction.onMouseUp());
    // 右键删除
    document.querySelector('body').addEventListener('contextmenu', (event) => {
      const { target } = event;
      // 当前选中的点不包含point 退出
      if (!target.classList.contains('point')) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.button === 2 && sortPointArr.value.length > 2) {
        colorPoint.deletePoint(activePoint.value);
        colorPoint.setBGColor();
      }
    });
  }
};
// 打开颜色设置弹窗
const openRibbon = () => {
  sliderColor = document.createElement('div');
  sliderColor.className = 'slider-color-ribbon';
  sliderContent = document.createElement('div');
  sliderContent.className = 'slider-content-ribbon';
  sliderContent.innerHTML = extra;
  sliderColor.appendChild(sliderContent);

  colorPoint.initPoint(mouseAction.onMouseDown);
  colorPoint.setSliderColor();
  mouseAction.initMouseEvent();
  // 给sliderContent增加右键事件
  sliderContent.addEventListener('click', (event) => {
    if (event.buttons === 2) return;
    event.preventDefault();
    event.stopPropagation();
    // 当前点击为point 退出
    if (event.target.classList.contains('point')) return;
    // 新增一个点
    colorPoint.addPoint();
    colorPoint.initPoint(mouseAction.onMouseDown);
  });
};

const handleChange = (params) => {
  console.log('%c [ params ]-319', 'font-size:13px; background:#82aea9; color:#c6f2ed;', params);
  if (!activePoint.value) activePoint.value = pointArr[0].id;
  pointArr.find((item) => item.id === activePoint.value).color = params;
  const point = colorPicker.value.pickerRef.querySelector(`#point-${activePoint.value}`);
  point.style.background = params;
  colorPoint.setBGColor(true);
};

onMounted(() => {
  Object.entries(props.modelValue)
    .sort((a, b) => a[0] - b[0])
    .forEach(([key, value]) => {
      const percent = Number(key).toFixed(2);
      const id = initId(percent);
      extra += colorPoint.setPoint(id);
      pointArr.push({ id, percent, color: value });
    });
  colorPoint.setBGColor();
});
onBeforeUnmount(() => {
  document.querySelector('body').removeEventListener('click', () => colorPoint.setBGColor());
  document.querySelector('body').removeEventListener('mousemove', mouseAction.onButtonMove);
  document.querySelector('body').removeEventListener('mouseup', mouseAction.onMouseUp);
});
</script>

<style scoped lang="scss">
.ribbon-list-content {
  min-width: 40px;
  height: 100%;
  width: 100%;
  background-color: #1b1e25;
  border: 1px solid #393b4a !important;
  border-radius: 4px !important;
  padding: 3px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  &:hover {
    border: 1px solid #642cff !important;
  }
  &:active {
    border: 1px solid #642cff !important;
  }
  .current-color {
    width: 100%;
    height: 100%;
    background: v-bind(currentColorBlock) !important;
  }
  :deep(.vc-color-wrap) {
    width: 100%;
    height: 14px;
    overflow: hidden;
    display: flex;
    margin-left: 10px;
    align-items: center;
    .current-color {
      width: 100%;
      height: 100%;
      background: v-bind(currentColorBlock) !important;
    }
  }
}
</style>
