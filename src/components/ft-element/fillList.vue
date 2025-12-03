<!--
 * @Author: Su
 * @Date: 2023-12-29 15:37:18
 * @LastEditTime: 2024-04-25 09:50:13
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\fillList.vue
-->
<template>
  <div ref="fillContent" class="fill-list-content" :style="{ width: `${width || 40}px` }">
    <div
      :class="['fill-list flex', { 'fill-list-img': markerType === 'img' }]"
      @click="handleClick"
    >
      <div
        v-for="item in state.data"
        :key="item"
        :class="['fill-list-item', { 'fill-list-item-img': markerType === 'img' }]"
        :style="{ background: listBgStyle(item) }"
      ></div>
      <i class="fs-12 iconfont iconfont-shangjiantou shangjiantou"></i>
    </div>
    <el-dialog
      v-model="state.visible"
      title="设置样式"
      class="collClassify"
      width="290"
      :append-to-body="false"
      :before-close="dialogBeforeClose"
      :close-on-click-modal="false"
    >
      <div class="content">
        <div class="dialog-fill-content">
          <div
            v-for="(item, index) in state.data"
            :key="item"
            class="dialog-fill-list flex flex-center"
          >
            <template v-if="state.type === 'number'">
              <ft-input v-model="item.minName" :controls="false" :disabled="true" />
              <div class="line">-</div>
              <ft-input
                v-model="item.maxName"
                :controls="false"
                :type="index === state.data.length - 1 ? 'text' : 'number'"
                :disabled="index === state.data.length - 1"
                @change="handleInput(item)"
              />
            </template>
            <template v-else>
              <ft-input
                v-model="item.label"
                type="text"
                :disabled="allowDelete ? false : !index"
                class="stringList"
                @change="handleInput(item)"
              />
              &nbsp;
            </template>
            &nbsp;
            <ft-color-picker
              v-if="markerType === 'color'"
              v-model="item.color"
              class="fill-color-picker"
              format="rgb"
              :show-input="false"
              @change="handleChangeColor(item)"
            />
            <!-- 图片  -->
            <template v-else>
              <div
                v-for="(subItem, subIndex) in filterList"
                :key="subIndex"
                class="upload-box"
                :title="state.nameList[subIndex]"
              >
                <ft-upload
                  v-model="item[subItem]"
                  :multiple="false"
                  size="small"
                  :accept="['.jpg', '.jpeg', '.png']"
                  resource-type="1"
                  :show-file-list="false"
                  :resouce-upload="true"
                  system-resource="[2,5]"
                  @change="handleChangeimg(item, subItem)"
                >
                </ft-upload>
              </div>
            </template>
            <!-- 删除当前条/第一条不可删除 -->
            <div
              class="iocnfont iconfont-closeToHomepage dialog-fill-list-close"
              @click="removeList(item, index, allowDelete)"
            ></div>
          </div>
        </div>

        <div v-if="state.visibleAdd" class="list-add flex flex-center">
          <ft-input
            v-model="state.addModel"
            class="list-add-input"
            :type="state.type === 'number' ? 'number' : 'text'"
            :controls="false"
          />
          <i class="iconfont iconfont-xuanzhong" @click="handleAdd"></i>
          <i
            class="iocnfont iconfont-closeToHomepage dialog-fill-list-close"
            @click="cancelAdd"
          ></i>
        </div>
        <span v-if="!state.visibleAdd" class="addFillContent" @click="state.visibleAdd = true">
          <i class="iconfont iconfont-addIcon"></i>&nbsp;添加字段
        </span>
      </div>
      <div class="dialog-footer flex flex-center">
        <el-button class="purple" @click="handleAddControl('取消')">取消</el-button>
        <el-button class="purple" @click="handleAddControl('确定')">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus';
import { cloneDeep } from 'lodash';
import { defineProps, defineEmits, nextTick, onMounted, reactive, watch, computed, ref } from 'vue';
import { aseSort } from '@/utils/util';
import { setMinioUrl } from '@/config';
import { Tools } from '@/funcity';

const props = defineProps({
  modelValue: { type: String, defalut: '' },
  width: { type: Number },
  type: { type: String, default: 'number' },
  filterList: { type: Array, default: () => ['color'] },
  // 列表类型/color/img
  markerType: { type: String, default: 'color' },
  allowDelete: { type: Boolean, default: false },
  nameList: {
    type: Object,
    default: () => {
      return {
        0: '顶面',
        1: '侧面',
        2: '透明贴图'
      };
    }
  }
});
const emits = defineEmits(['update:modelValue', 'change']);
const defaultData = JSON.parse(JSON.stringify(props.modelValue));
const state = reactive({
  data: [],
  type: props.type,
  dialogVisible: false,
  visible: false,
  visibleAdd: false,
  addModel: null,
  modelData: cloneDeep(props.modelValue),
  nameList: props.nameList,
  positionTop: 0
});
const fillContent = ref(null);
const filterList = computed(() => {
  return props.filterList;
});
const markerType = computed(() => {
  return props.markerType;
});
const listBgStyle = (item) => {
  let style = item[filterList.value[0]];
  if (item.sideUrl || item.topUrl) {
    style = `url(${setMinioUrl(item.sideUrl)})`;
  } else if (markerType.value !== 'color') {
    const url = filterList.value.length > 1 ? item[filterList.value[1]] : item[filterList.value[0]];
    style = `url(${setMinioUrl(url)})`;
  } else if (item.color instanceof Array) {
    const { color } = item;
    style = Tools.stringifyColor(Tools.resolveRGB(color[0], color[1], color[2]));
  } else {
    style = item.color;
  }
  return style;
};

const processTwoOrLessKeys = (data, sortKeys, keys) => {
  const min = parseFloat(sortKeys[0]);
  const max = parseFloat(keys.length === 1 ? sortKeys[0] : sortKeys[1]);
  const minName = `min(${min})`;
  const maxName = `max(${max})`;
  const urlInfo = data[sortKeys[keys.length - 1]];
  const hasAlphaUrl = Object.keys(urlInfo).filter((item) => item === 'alphaUrl');
  if (!hasAlphaUrl.toString() && filterList.value.length > 1) {
    urlInfo.alphaUrl = '';
  }

  return [
    {
      label: sortKeys[0],
      min,
      minName,
      max,
      maxName,
      ...urlInfo
    }
  ];
};

const processMoreThanTwoKeys = (data, sortKeys, keys) => {
  return Object.entries(data)
    .map((item, index) => {
      const min = sortKeys[index];
      const maxKey = sortKeys[index + 1];
      if (!maxKey) {
        return null; // 如果找不到大于min的键，则返回null
      }
      const max = parseFloat(maxKey);
      const minName = index === 0 ? `min(${min})` : min;
      const maxName = keys.length - 2 === index ? `max(${max})` : `${max}`;
      const urlInfo = data[sortKeys[index + 1]];
      const hasAlphaUrl = Object.keys(urlInfo).filter((key) => key === 'alphaUrl');
      if (!hasAlphaUrl.toString() && filterList.value.length > 1) {
        urlInfo.alphaUrl = '';
      }

      return {
        label: sortKeys[index],
        min,
        minName,
        max,
        maxName,
        ...urlInfo
      };
    })
    .filter((item) => item !== null);
};
const convertDataString = (data) => {
  const otherKey = Object.keys(data).find((key) => key === 'other');
  const newData = Object.entries(data).map(([label, params]) => {
    const labelString = label === 'other' ? 'other' : label;
    return { label: labelString, historyName: labelString, ...params };
  });
  if (otherKey) {
    const otherIndex = newData.findIndex((item) => item.label === 'other');
    if (otherIndex !== -1) {
      const otherItem = newData.splice(otherIndex, 1)[0];
      newData.unshift(otherItem);
    }
  }
  return newData;
};
const convertData = (data) => {
  if (state.type === 'string') {
    return convertDataString(data);
  }
  const sortKeys = aseSort(Object.keys(data));
  const keys = Object.keys(cloneDeep(data));

  if (keys.length <= 2) {
    return processTwoOrLessKeys(data, sortKeys, keys);
  }

  return processMoreThanTwoKeys(data, sortKeys, keys);
};
// 初始化数据解析 解析成数组对象格式
// const convertData = (data) => {
//   if (state.type === 'string') {
//     return convertDataString(data);
//   }
//   const sortKeys = aseSort(Object.keys(data));
//   const keys = Object.keys(cloneDeep(data));

//   if (keys.length <= 2) {
//     const min = parseFloat(sortKeys[0]);
//     const max = parseFloat(keys.length === 1 ? sortKeys[0] : sortKeys[1]);
//     const minName = `min(${min})`;
//     const maxName = `max(${max})`;
//     const urlInfo = data[sortKeys[keys.length - 1]];
//     const hasAlphaUrl = Object.keys(urlInfo).filter((item) => item === 'alphaUrl');
//     if (!hasAlphaUrl.toString() && filterList.value.length > 1) {
//       urlInfo.alphaUrl = '';
//     }

//     return [
//       {
//         label: sortKeys[0],
//         min,
//         minName,
//         max,
//         maxName,
//         ...urlInfo
//       }
//     ];
//   }

//   return Object.entries(data)
//     .map((item, index) => {
//       const min = sortKeys[index];
//       const maxKey = sortKeys[index + 1];
//       if (!maxKey) {
//         return null; // 如果找不到大于min的键，则返回null
//       }
//       const max = parseFloat(maxKey);
//       const minName = index === 0 ? `min(${min})` : min;
//       const maxName = keys.length - 2 === index ? `max(${max})` : `${max}`;
//       const urlInfo = data[sortKeys[index + 1]];
//       const hasAlphaUrl = Object.keys(urlInfo).filter((key) => key === 'alphaUrl');
//       if (!hasAlphaUrl.toString() && filterList.value.length > 1) {
//         urlInfo.alphaUrl = '';
//       }

//       return {
//         label: sortKeys[index],
//         min,
//         minName,
//         max,
//         maxName,
//         ...urlInfo
//       };
//     })
//     .filter((item) => item !== null); // 过滤掉为null的数据
// };

const handleClick = () => {
  state.visible = !state.visible;
};
// 新增数据
const handleAdd = () => {
  if (state.addModel == null) {
    ElMessage.warning('请输入范围内的值');
  } else {
    const keyName = String(state.addModel);

    const values = {};
    filterList.value.forEach((item) => {
      values[item] = markerType.value === 'color' ? 'rgb(233,133,233)' : '';
    });

    state.modelData[keyName] = values;
    state.data = convertData(state.modelData);
    state.visibleAdd = false;
    state.addModel = null;
  }
};
// 输入框修改已有数据
const handleInput = (item) => {
  const key1 = state.type === 'number' ? item.max : item.historyName;
  const newKey = state.type === 'number' ? item.maxName : item.label;

  // 创建一个新的对象并复制原始对象的所有属性到该对象上
  const newObj = { ...state.modelData };
  // 删除原始对象中的 key1
  delete state.modelData[key1];
  // 添加新的键名 newKey 及其相应的值到原始对象中
  state.modelData[newKey] = newObj[key1];
  state.data = convertData(state.modelData);
};
// 颜色修改
const handleChangeColor = (params) => {
  const name = state.type === 'number' ? params.max : params.label;
  state.modelData[name].color = params.color;
};
// 图片修改
const handleChangeimg = (item, subItem) => {
  const name = state.type === 'number' ? item.max : item.label;
  state.modelData[name][subItem] = item[subItem];
};
// 取消新增
const cancelAdd = () => {
  state.visibleAdd = false;
  state.addModel = null;
};
// 删除当前条
const removeList = (item, index, allowDelete) => {
  const values = Object.keys(state.modelData);
  if (index === 0 && !allowDelete) {
    ElMessage.warning('最后一个不允许删除');
    return;
  }
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    if (String(item.max ?? item.historyName) === String(values[values.length - 1]))
      delete state.modelData[item.label];
    else {
      delete state.modelData[item.max ?? item.historyName];
    }
    state.data = convertData(state.modelData);
  });
};
const dialogBeforeClose = () => {
  state.visible = false;
  state.modelData = defaultData;
  state.data = convertData(state.modelData);
};
const handleAddControl = (params) => {
  switch (params) {
    case '确定':
      emits('change', emits('update:modelValue', state.modelData));
      state.visible = false;
      break;
    case '取消':
      dialogBeforeClose();
      break;
    default:
      break;
  }
};

watch(
  () => props.type,
  (n) => {
    state.type = n;
    state.data = convertData(state.modelData);
  }
);
watch(
  () => props.modelValue,
  (n) => {
    state.modelData = n;
    state.data = convertData(n);
  }
);

onMounted(() => {
  nextTick(() => {
    state.data = convertData(state.modelData);
  });
});
</script>

<style lang="scss" scoped>
:deep(.el-button) {
  border-radius: 6px !important;
  padding: 2px 12px !important;
}
.fill-list-content {
  min-width: 40px;
  height: 100%;
  background-color: #1b1e25;
  border: 1px solid #393b4a !important;
  border-radius: 4px !important;
  padding: 3px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  .fill-list {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
  }
  .fill-list-item {
    min-width: 2px;
    max-width: 40px;
    height: 100%;
    flex: 1 0 auto;
    background-size: contain !important;
  }
  .fill-list-img {
    width: 100%;
    height: 100%;
    align-items: center;
    justify-content: center;
    .fill-list-item-img {
      // width: 20px;
      min-width: 5px;
      max-width: 20px;
      height: 20px;
      margin: 1px;
    }
  }
  .addFillContent {
    text-align: left;
    cursor: pointer;
    color: var(--system-color) !important;
    display: inline-block;
    .iconfont {
      color: var(--system-color) !important;
    }
  }
}
.dialog-fill-list-close,
.line,
.iconfont-addIcon,
.iconfont-xuanzhong {
  text-align: center;
  cursor: pointer;
  color: #b4b7c1;
  font-size: 12px;
}
.collClassify {
  // width: 90%;
  // position: fixed;
  // left: 5%;
  width: 290px;
  // left: -52%;
  // top: 35px;
  min-height: 100px;
  max-height: 250px;
  height: fit-content;
  overflow: hidden;
  z-index: 12;
  background: #28292c;
  border-radius: 2px;
  padding: 10px 2px 10px 10px;
  box-sizing: border-box;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.5);
  position: fixed;
  right: 20px;
  margin-top: 10px;
  .dialog-fill-content {
    max-height: 200px;
    min-height: 40px;
    height: fit-content;
    overflow: auto;
  }
  .el-dialog__header {
    display: none;
  }
  .el-dialog__body {
    padding: 10px;
  }
  .ft-input,
  .fill-color-picker,
  .dialog-fill-list {
    width: calc(100% - 2px) !important;
    height: 26px;
    line-height: 26px;
  }
  .dialog-fill-list {
    margin-bottom: 10px;
    &:last-child {
      margin-bottom: 0;
    }
    .inputBox {
      flex: 1 0 25%;
    }
    .stringList.inputBox {
      flex: 1 0 59%;
    }
    :deep(.el-input),
    :deep(.el-input-number) {
      height: 100%;
      .el-input__inner {
        height: 100%;
      }
      .el-input__wrapper {
        height: calc(100% - 2px);
      }
    }
    :deep(.vc-color-wrap) {
      height: 100% !important;
    }
  }
  .fill-color-picker {
    flex: 10%;
  }
  .line {
    padding: 0 5px;
  }
  .inputBox {
    margin: 0;
  }
  // .dialog-footer {
  //   margin-top: 10px;
  // }
}
.list-add {
  // margin-top: 10px;
  margin-bottom: 10px;
  .list-add-input {
    flex: 1 0 50%;
  }
  .iconfont {
    flex: 1 0 10%;
  }
}
.upload-box {
  height: 26px !important;
  line-height: 26px !important;
  margin-left: 5px;
  box-sizing: border-box;
  :deep(.el-upload) {
    .iconfont {
      font-size: 12px;
      right: 3px !important;
    }
    .upload-img {
      padding: 6px 16px 6px 6px;
      box-sizing: border-box;
    }
  }
}
.shangjiantou {
  position: absolute;
  right: 3px;
  color: var(--ft-color-white);
}
:deep(.el-input) {
  .el-input__wrapper {
    padding: 0 5px;
  }
}
.dialog-footer {
  :deep(.el-button) {
    height: 26px;
  }
}
:deep(.el-dialog) {
  .el-dialog__header {
    padding: 10px;
  }
  .el-dialog__body {
    padding: 10px;
  }
}
</style>
