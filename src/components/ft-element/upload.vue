<!--
 * @Author: your name
 * @Date: 2023-04-23 14:08:27
 * @LastEditTime: 2024-01-05 15:39:55
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\upload.vue
-->
<template>
  <div
    class="local-upload"
    @mouseenter.stop="state.showTip = true"
    @mouseleave.stop="state.showTip = false"
  >
    <el-upload
      ref="uploadRef"
      v-model="modelData"
      action="#"
      :auto-upload="true"
      :show-file-list="false"
      :on-remove="handleRemove"
      :http-request="uploadFile"
      :accept="acceptList"
    >
      <!-- <template v-if="!modelData || state.showTip"> -->
      <template v-if="uploadSize === 'large'">
        <div class="upload-tips" v-if="!modelData || state.showTip">
          <slot name="newbtn"></slot>
          <el-button class="purple">点击上传</el-button>
          <i
            v-if="modelData && state.showTip"
            @click.stop="handleRemove"
            class="remove iconfont iconfont-shanchu1"
          ></i>
        </div>
      </template>
      <template v-if="uploadSize === 'small'">
        <div class="upload-tips">
          <i class="remove iconfont iconfont-shangjiantou"></i>
        </div>
      </template>
      <template v-if="modelData">
        <img v-if="!isHDR" class="upload-img" :src="setMinioUrl(modelData)" alt="" />
        <i v-else class="iconfont-hdr fs-30"></i>
      </template>
    </el-upload>
    <div class="bottomLabel" v-if="bottomLabel">
      {{ bottomLabel }}
    </div>
  </div>
</template>
<script setup>
import { defineProps, defineEmits, ref, watch, computed, reactive } from 'vue';
import { vectorUploadFile } from '@/api/build';
import { setMinioUrl } from '@/config';
// import { getVideoBase64 } from '@/config/baseSetting';
// import { ElMessage } from 'element-plus';

const props = defineProps({
  modelValue: { type: [String, Number] },
  accept: { type: [Array, String] },
  // 显示文件列表
  showFileList: { type: Boolean, default: false },
  multiple: { type: Boolean, default: false },
  resourceType: { type: String },
  size: { type: String, default: 'large' },
  bottomLabel: { type: String, default: '' }
});

const emits = defineEmits(['change', `update:modelValue`]);
const modelData = ref(props.modelValue);
const state = reactive({
  showTip: false
});
const acceptList = computed(() => {
  let res = props.accept;
  if (Array.isArray(props.accept)) {
    res = props.accept.join(',');
  }
  return res;
});
const isHDR = computed(() => {
  return acceptList.value.indexOf('.hdr') >= 0;
});
const uploadSize = computed(() => {
  return props.size;
});
const uploadFile = (options) => {
  const { file } = options;
  const formdata = new FormData();
  const params = {
    file,
    id: localStorage.getItem('sceneId'),
    // 资源类型 0.三维模型,1.图片,2.视频，3.材质贴图，4.GEOJSON
    resourceType: props.resourceType
  };
  Object.keys(params).forEach((item) => {
    formdata.append(item, params[item]);
  });
  vectorUploadFile(formdata).then((res) => {
    const { code, result } = res.data;
    if (code !== 200) return;
    emits('change', emits(`update:modelValue`, result.url));
    console.log('%c [ res ]-139', 'font-size:13px; background:#e9cdbc; color:#ffffff;', res);
  });
};
const handleRemove = () => {
  emits('change', emits(`update:modelValue`, ''));
};
watch(
  () => props.modelValue,
  (n) => {
    console.log(n, 'n');
    modelData.value = n;
  }
);
</script>
<style lang="scss" scoped>
.local-upload,
.local-upload > div,
img {
  width: 100%;
  height: 100%;
}
.not-allowed {
  cursor: not-allowed !important;
  & > div {
    pointer-events: none;
  }
}
.upload-box {
  width: 100%;
  height: 102px;
  font-size: 12px;
  box-sizing: border-box;
  &:hover {
    border-color: #642cff;
  }
  img {
    object-fit: contain;
  }
  .upload-tips {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
  }
  .remove {
    height: 20px;
    line-height: 20px;
    color: #fff;
    position: absolute;
    font-size: 16px;
    right: 5px;
    top: 3px;
    z-index: 2;
  }
  .upload-img {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 0;
  }
}
:deep(.el-upload) {
  width: 100%;
  height: 100%;
  background: #1b1e25;
  border: none;
  border-radius: 4px;
  position: relative;
  .el-upload-dragger {
    box-sizing: border-box;
    background: transparent !important;
    padding: 0 !important;
    &:hover {
      border: none !important;
    }
  }
}
.bottomLabel {
  position: absolute;
  top: 80%;
  width: 100%;
  text-align: center;
  font-family: Source Han Sans CN-Normal, Source Han Sans CN;
  font-size: 12px;
  font-weight: 400;
  color: #b4b7c1;
  background-clip: text;
  -webkit-background-clip: text;
}
</style>
