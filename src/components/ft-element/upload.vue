<!--
 * @Author: your name
 * @Date: 2023-04-23 14:08:27
 * @LastEditTime: 2024-08-14 18:23:56
 * @LastEditors: chris.c Chris.C@frontop.cn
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
      v-if="!resouceUpload"
      ref="uploadRef"
      v-model="modelData"
      action="#"
      :auto-upload="true"
      :show-file-list="false"
      :on-remove="handleRemove"
      :http-request="uploadFile"
      :accept="acceptType"
      :drag="drag"
    >
      <!-- <template v-if="!modelData || state.showTip"> -->
      <template v-if="uploadSize === 'large'">
        <div v-if="!modelData || state.showTip" class="upload-tips">
          <slot name="newbtn"></slot>
          <el-button v-if="showFileList" class="purple" @click.stop="resouceDialogVisible = true">
            选择素材
          </el-button>
          <el-button v-if="isHDR" class="purple">点击上传</el-button>
          <i
            v-if="modelData && state.showTip"
            class="remove iconfont iconfont-shanchu1"
            @click.stop="handleRemove"
          ></i>
        </div>
      </template>
      <template v-if="uploadSize === 'small'">
        <div class="upload-tips">
          <i class="remove iconfont iconfont-shangjiantou"></i>
        </div>
      </template>
      <!-- 显示资源 -->
      <template v-if="modelData">
        <ft-image :url="modelData" :show-tip-img="false" />
      </template>
    </el-upload>
    <div
      v-else
      class="resouceUpload"
      @mouseover="state.showResBotton = true"
      @mouseleave="state.showResBotton = false"
      @click="handleResoceClick"
    >
      <template v-if="modelData">
        <ft-image :url="modelData" :show-tip-img="false" />
        <template v-if="uploadSize === 'small' && modelData && state.showTip">
          <i class="remove iconfont iconfont-shanchu1" @click.stop="handleRemove"></i>
        </template>
      </template>
      <div v-if="showFileList && (!modelData || state.showResBotton)" class="upload-tips">
        <i
          v-if="modelData && state.showTip"
          class="remove iconfont iconfont-shanchu1"
          @click.stop="handleRemove"
        ></i>
        <el-button class="purple" @click.stop="resouceDialogVisible = true"> 选择素材 </el-button>
      </div>
    </div>
    <div v-if="bottomLabel" class="bottomLabel">
      {{ bottomLabel }}
    </div>
  </div>
  <ft-dialog
    v-if="resouceDialogVisible"
    class="resouceDialog"
    title="素材选择"
    :visible="resouceDialogVisible"
    @close="resouceDialogVisible = false"
  >
    <resouceDialog
      v-model="modelData"
      :accept="acceptType"
      :type="props.type"
      :resource-type="resourceType"
      :system-resouce="props.systemResouce"
      @change="handleChangeResouce"
      @close="resouceDialogVisible = false"
    />
  </ft-dialog>
</template>
<script setup>
import { defineProps, defineEmits, ref, watch, computed, reactive } from 'vue';
import { vectorUploadFile } from '@/api/build';
import { setMinioUrl } from '@/config';
import { getImageFromHdr } from '@/utils/hdrToImage';
import resouceDialog from '@/components/resouceDialog/index.vue';
import { getFileType } from '@/utils/file';
import { useStore } from 'vuex';
import { ElMessage } from 'element-plus';
import { acceptList } from '@/option/config';

const store = useStore();
const props = defineProps({
  // 必填 资源地址
  modelValue: { type: [String, Number] },
  // 必填 文件类型 根据config文件查询到支持的文件类型，启用此属性将覆盖（废弃）accept属性
  resourceType: { type: [String, Number] },
  // 必填 选择资源类型 默认选择城市资源以及图标
  systemResouce: { type: Array, default: () => [2, 5] },
  // 可选 文件类型 废弃
  accept: { type: [Array, String] },
  // 可选 是否显示文件列表
  showFileList: { type: Boolean, default: false },
  // 可选
  multiple: { type: Boolean, default: false },
  // 可选
  size: { type: String, default: 'large' },
  // 可选
  bottomLabel: { type: String, default: '' },
  // 可选 是否允许拖拽上传
  drag: { type: Boolean, default: false },
  // 可选 是否打开资源选择 否则默认使用上传
  resouceUpload: { type: Boolean, default: false },
  // 可选
  type: { type: Number, default: 1 }
});

const emits = defineEmits(['change', `update:modelValue`]);
const modelData = ref(props.modelValue);
const resouceDialogVisible = ref(false);
const state = reactive({
  showTip: false,
  hdrImg: null,
  // 选择素材按钮 没有资源时显示 有资源后隐藏 鼠标移入显示 鼠标移出隐藏
  showResBotton: true,
  zipCover: modelData.value
});
const acceptType = computed(() => {
  let res = props.accept;
  const { resourceType } = props;
  if (resourceType) {
    res = acceptList[Number(resourceType)].join(',');
  }
  return res;
});
const isHDR = ref(modelData.value ? modelData.value.indexOf('.hdr') >= 0 : false);
const uploadSize = computed(() => {
  return props.size;
});
const getFileUrl = (url) => {
  if (typeof url !== 'string') return '';
  return url?.match(/(^http:\/\/|^https:\/\/|^\/\/|data:image\/)/) ? url : setMinioUrl(url);
};
// hdr文件转img
const hdrPreviewImg = (url) => {
  getImageFromHdr(url).then((res) => {
    state.hdrImg = res;
  });
};
const uploadFile = (options) => {
  if (!props.accept.includes(getFileType(options.file.name))) {
    ElMessage.error('请检查上传文件格式！');
    return;
  }
  if (props.resourceType < 0) return;
  const { file } = options;
  const formdata = new FormData();
  const params = {
    file,
    id: store.state.active.sceneId,
    // 资源类型 0.三维模型,1.图片,2.视频，3.材质贴图，4.GEOJSON
    resourceType: props.resourceType
  };
  Object.keys(params).forEach((item) => {
    formdata.append(item, params[item]);
  });
  vectorUploadFile(formdata).then((res) => {
    const { code, result } = res.data;
    if (code !== 200) return;
    if (isHDR.value) {
      hdrPreviewImg(result.url);
    }
    emits('change', emits(`update:modelValue`, result.url));
  });
};
const handleRemove = () => {
  emits('change', emits(`update:modelValue`, ''));
};
const handleResoceClick = () => {
  if (props.resouceUpload && !props.showFileList) {
    resouceDialogVisible.value = true;
  }
};
const handleChangeResouce = (res) => {
  if (acceptType.value.indexOf(getFileType(res.url)) >= 0) {
    state.zipCover = res.cover;
    emits('change', emits(`update:modelValue`, modelData.value));
  }
};
watch(
  () => props.modelValue,
  (n) => {
    isHDR.value = modelData.value ? modelData.value.indexOf('.hdr') >= 0 : false;
    if (isHDR.value && n) {
      hdrPreviewImg(getFileUrl(n));
    } else {
      modelData.value = n;
    }
  },
  { immediate: true }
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
    color: var(--ft-color-white);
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
