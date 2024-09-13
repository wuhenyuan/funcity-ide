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
    >
    </ColorPicker>
  </div>
</template>

<script setup>
import { ColorPicker } from 'vue3-colorpicker';
import {
  reactive,
  defineProps,
  onMounted,
  ref,
  computed,
  onBeforeUnmount,
  watch,
  defineEmits
} from 'vue';

const activePoint = ref(0);
const isDragging = ref(false);
const colorPicker = ref();
const fillContent = ref();
const props = defineProps({
  modelValue: {
    type: Object
  }
});
let extra = '';
const pointArr = reactive([]);

const sortPointArr = computed(() => {
  return [...pointArr].sort((a, b) => {
    return Number(a.percent) - Number(b.percent);
  });
});
const pureColor = ref();
const gradientColor = ref('');
const emits = defineEmits(['change', 'update:modelValue']);

const setCurrentColor = (currentColor) => {
  let colorArr = '';
  const emitColor = currentColor.reduce((accumulator, currentValue) => {
    colorArr += ` ,${currentValue.color} ${Number(currentValue.percent * 100).toFixed(0)}%`;
    accumulator[Number(currentValue.percent).toFixed(2)] = currentValue.color;
    return accumulator;
  }, {});
  if (fillContent.value) {
    fillContent.value.querySelector(
      '.current-color'
    ).style.background = `linear-gradient(90deg${colorArr})`;
  }
  return { colorArr, emitColor };
};

watch(
  () => sortPointArr.value,
  (n) => {
    setCurrentColor(n);
  }
);

let sliderColor;
const setBGColor = (emit) => {
  if (sliderColor) {
    const { colorArr, emitColor } = setCurrentColor(sortPointArr.value);
    sliderColor.style.background = `linear-gradient(90deg${colorArr})`;
    gradientColor.value = `linear-gradient(90deg${colorArr})`;
    if (emit && colorPicker.value?.pickerRef.querySelector('.vc-colorpicker--container')) {
      emits('change', emits('update:modelValue', emitColor));
    }
  }
};

const getCurrentPoint = (index) => {
  return colorPicker.value.pickerRef.querySelector(`#point-${index}`);
};

const onMouseDown = (item) => {
  activePoint.value = item;
  isDragging.value = true;
  pureColor.value = pointArr[activePoint.value].color;
};

const onButtonMove = (event) => {
  if (isDragging.value) {
    const rect = colorPicker.value.pickerRef
      .querySelector('.slider-content')
      .getBoundingClientRect();
    const x = event.clientX - rect.left;
    const percent = x / rect.width;
    if (percent < 0 || percent > 1) return;
    getCurrentPoint(activePoint.value).style.left = `calc(${percent * 100}% - 8px)`;
    pointArr[activePoint.value].percent = percent;
  }
};

const onMouseUp = () => {
  isDragging.value = false;
  setBGColor(true);
};

const initMouseEvent = () => {
  document.querySelector('body').addEventListener('click', () => {
    setBGColor();
  });
  // 拖拽
  document.querySelector('body').addEventListener('mousemove', (event) => onButtonMove(event));
  // 完成拖拽动作
  document.querySelector('body').addEventListener('mouseup', () => onMouseUp());
};

onMounted(() => {
  Object.entries(props.modelValue)
    .sort((a, b) => a[0] - b[0])
    .forEach(([key, value], index) => {
      extra += `<div class="point" id="point-${index}"></div>`;
      pointArr.push({ id: index, percent: Number(key).toFixed(2), color: value });
    });
  setCurrentColor(sortPointArr.value);
  initMouseEvent();
});

const openRibbon = () => {
  sliderColor = document.createElement('div');
  sliderColor.className = 'slider-color';
  sliderColor.innerHTML = `<div class="slider-content">${extra}</div>`;
  const { pickerRef } = colorPicker.value;
  const fillSliderContent = pickerRef.querySelector('.vc-chrome-colorPicker');
  if (!fillSliderContent) return;
  fillSliderContent.prepend(sliderColor);
  sortPointArr.value.forEach((item) => {
    const point = pickerRef.querySelector(`#point-${item.id}`);
    point.style.background = item.color;
    // 点击色带中的按钮
    point.addEventListener('mousedown', () => onMouseDown(item.id));
    // 初始化色带状态
    point.style.left = `calc(${Number(item.percent) * 100}% - 8px)`;
  });
  setBGColor();
};

const handleChange = (params) => {
  pointArr[activePoint.value].color = params;
  const point = colorPicker.value.pickerRef.querySelector(`#point-${activePoint.value}`);
  point.style.background = params;
  setBGColor();
};

onBeforeUnmount(() => {
  document.querySelector('body').removeEventListener('click', () => setBGColor());
  document.querySelector('body').removeEventListener('mousemove', onButtonMove);
  document.querySelector('body').removeEventListener('mouseup', onMouseUp);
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
  :deep(.vc-color-wrap) {
    width: 100%;
    height: 14px;
    overflow: hidden;
    display: flex;
    margin-left: 10px;
    align-items: center;
  }
}
</style>
