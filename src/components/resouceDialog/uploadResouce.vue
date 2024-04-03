<!--
 * @Author: Su
 * @Date: 2024-03-05 14:38:25
 * @LastEditTime: 2024-04-03 11:32:39
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\resouceDialog\uploadResouce.vue
-->
<template>
  <ft-dialog class="uploadResouce" :title="title" :append-to-body="true" @close="handleClose">
    <div class="content">
      <el-form
        ref="resouceFormRef"
        :model="resouceForm"
        label-width="100px"
        status-icon
        :rules="rule"
      >
        <el-form-item label="类型:">
          <ft-radio
            @change="handleRadio"
            v-model="formData.resourceType"
            :list="typeList"
          ></ft-radio>
        </el-form-item>
        <span class="tips" v-if="formData.resourceType === 0">*模型文件必须小于100M</span>
        <template v-if="formData.resourceType !== 5">
          <el-form-item label="上传文件:">
            <div class="upload-box">
              <el-upload
                v-model="formData.file"
                :multiple="false"
                :accept="accept"
                :drag="true"
                action="#"
                :auto-upload="true"
                :show-file-list="false"
                :on-remove="handleRemove"
                :http-request="uploadFile"
              />
              <template v-if="formData.file">
                <img class="upload-view" v-if="formData.resourceType === 0" :src="modelImg" />
                <img
                  class="upload-view"
                  v-else-if="formData.resourceType === 1"
                  :src="getFileUrl(formData.file)"
                />
                <img
                  class="upload-view"
                  v-else-if="formData.resourceType === 2"
                  :src="formData.file"
                />
                <img class="upload-view" v-else src="@img/bg/default_content_item.png" alt="" />
              </template>
              <div v-else class="el-upload__text flex flex-center flex-wrap">
                <img src="@/assets/images/assets-upload.png" />
                <span class="upload-tip flex-100">单击或拖放文件至此处进行上传</span>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="上传到:">
            <ft-select v-model="formData.uploadSrc" :dic="state.uploadList"></ft-select>
          </el-form-item>
          <el-form-item label="名称:">
            <ft-input v-model="formData.fileName"></ft-input>
          </el-form-item>
        </template>
        <template v-else>
          <div class="zip-content flex">
            <div class="demo-carousel">
              <h3>上传天空盒图片组</h3>
              <h5 class="mb-20">1.准备图片组</h5>
              <p class="mb-20">
                天空盒由六张图片组成，分别代表在上、下、左、右、前、后方向立方体的贴图，请准备好包含如下格式内容的文件夹。
              </p>
              <p class="mb-20">图片名称以及格式与示例保持一致。</p>
              <p class="mb-20">
                目前仅支持 <span class="system-color">png</span> 及
                <span class="system-color">jpg</span> 格式图片
              </p>
              <div class="example-area">
                <div class="folder ml-8">
                  <span class="iconfont uinnova iconfont-zip mr-4"></span>
                  skyImgFolder.zip
                </div>
                <ul>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    right.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    left.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    bottom.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    top.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    front.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    back.jpg
                  </li>
                </ul>
              </div>
            </div>
            <div class="upload-zip">
              <el-upload
                v-model="formData.file"
                :multiple="false"
                :showFileList="false"
                :accept="accept"
                resourceType="-1"
                :drag="true"
                action="#"
                :auto-upload="true"
                :show-file-list="false"
                :on-remove="handleRemove"
                :http-request="uploadFile"
              />
              <div v-if="!formData.file" class="el-upload__text flex flex-center flex-wrap">
                <img src="@/assets/images/assets-upload.png" />
                <span class="upload-tip flex-100 text-center">单击或将【zip】文件拖动到此处</span>
              </div>
              <div v-else class="el-upload__text flex flex-center flex-wrap">
                <div class="iconfont iconfont-folder-close"></div>
                {{ formData.fileName }}
              </div>
            </div>
          </div>
        </template>
      </el-form>
    </div>
    <footer class="flex flex-justify-end">
      <el-button class="purple" @click="handleClose">取消</el-button>
      <el-button class="purple" @click="handleSubmit">确定</el-button>
    </footer>
  </ft-dialog>
</template>

<script setup>
import { computed, defineEmits, defineProps, reactive, watch } from 'vue';
import { fileToBase64, getFileUrl, getVideoBase64 } from '@/utils/file';
import { minioUploadFile } from '@/api/build';
import modelImg from '@/assets/images/assets-icon-modal.png';
import { acceptList } from '@/option/config';
import { ElMessage } from 'element-plus';

const emits = defineEmits(['update:modelValue', 'close']);
const props = defineProps({
  modelValue: { type: String },
  title: { type: String, default: '上传素材' },
  typeList: {
    type: Array,
    default: () => [
      { id: 1, label: '图片', value: 1 },
      { id: 2, label: '视频', value: 2 },
      { id: 2, label: 'hdr', value: 3 },
      { id: 3, label: 'zip压缩包', value: 5 }
    ]
  },
  acceptInfo: {
    type: Object,
    default: () => {
      return { 1: ['.png', '.jpg', '.gif'], 2: ['.mp4', '.webm'], 5: ['.zip'] };
    }
  },
  formInfo: {
    type: Object,
    default: () => {}
  }
});

const typeList = computed(() => {
  return props.typeList;
});
const state = reactive({
  uploadList: [],
  uploadFile: '',
  videoCover: ''
});
const formData = reactive({
  resourceType: typeList.value[0].value,
  file: '',
  uploadSrc: '',
  fileName: ''
});
const accept = computed(() => {
  console.log(
    '%c [  ]-190',
    'font-size:13px; background:#f29e93; color:#ffe2d7;',
    acceptList[formData.resourceType]?.toString()
  );
  return acceptList[formData.resourceType]?.toString();
});
// 切换类型选择
const handleRadio = () => {
  formData.file = '';
  formData.fileName = '';
};
// 关闭
const handleClose = () => {
  emits('close', true);
};
const uploadFile = async (options) => {
  if (formData.resourceType < 0) return;
  const { file } = options;
  if (formData.resourceType === 0 && file.size / 1024 / 1024 > 100) {
    formData.file = null;
    ElMessage.error('模型文件必须小于100M');
    return;
  }
  if (formData.resourceType === 1) {
    const base64file = await fileToBase64(file);
    formData.file = base64file;
  } else if (formData.resourceType === 2) {
    getVideoBase64(URL.createObjectURL(options.file)).then((res) => {
      state.videoCover = res;
      formData.file = res;
    });
  } else {
    formData.file = file;
  }
  formData.fileName = file.name;
  state.uploadFile = file;
};
const handleSubmit = () => {
  const formdata = new FormData();
  const params = {
    name: formData.fileName,
    file: state.uploadFile,
    // 分组id 全部数据时分组id传空不可传-2
    groupId: Number(formData.uploadSrc) >= 0 ? formData.uploadSrc : '',
    // id: localStorage.getItem('sceneId'),
    // 资源类型 0.三维模型,1.图片,2.视频，3.材质贴图，4.GEOJSON
    resourceType: String(formData.resourceType),
    fileType: '4' // 4 城市编辑器
  };
  Object.keys(params).forEach((item) => {
    formdata.append(item, params[item]);
  });
  minioUploadFile(formdata).then((res) => {
    const { result } = res.data;
    try {
      emits('change', emits(`update:modelValue`, result.url));
      emits('close');
    } catch {
      ElMessage.error(res.data.message);
    }
  });
};
watch(
  () => props.formInfo,
  (n) => {
    formData.uploadSrc = n.groupId;
    state.uploadList = n.groupList;
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
:deep(.el-form-item) {
  .el-form-item__label {
    width: 100px;
    text-align: right;
    position: relative;
    &::before {
      content: '*';
      color: #f56c6c;
      margin-right: 4px;
    }
  }
}
:deep(.el-button) {
  border-radius: 6px !important;
  padding: 2px 12px !important;
}
.zip-content {
  width: 100%;

  box-sizing: border-box;
  padding-bottom: 30px;
  padding: 10px 60px;
  .uinnova {
    font-size: 14px;
    font-family: '优设标题黑';
  }
  .demo-carousel {
    width: 50%;
    height: 400px;
    // width: 260px;
    font-size: 12px;
    color: #eee;
    .example-area {
      width: 260px;
      margin: 0 20px 0 0;
      padding: 5px;
      height: 200px;
      line-height: 24px;
      background: #222;
      color: #fff;
    }
  }
  .upload-zip {
    margin-left: 30px;
    width: 50%;
    background: #2b2b2b;
    border: 1px dashed #979797;
    border-radius: 6px;
    position: relative;
  }
}
.upload-box {
  width: 100%;
  height: 202px;
  font-size: 12px;
  box-sizing: border-box;
  position: relative;
  &:hover {
    border-color: #642cff;
  }
  .upload-view {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    object-fit: contain;
    padding: 20px;
    box-sizing: border-box;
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
.el-upload__text {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  font-size: 14px;
  padding: 20px;
  box-sizing: border-box;
  pointer-events: none;
  img {
    width: 100px;
    height: 100px;
  }
}
.upload-box > div,
.upload-zip > div {
  height: 100%;
}
:deep(.el-upload) {
  width: 100%;
  height: 100%;
  // height: 200px;
  background: #1b1e25;
  border: none;
  border-radius: 4px;
  position: relative;
  box-sizing: border-box;

  .el-upload-dragger {
    width: 100%;
    border: none;
    height: 100%;
    box-sizing: border-box;
    background: transparent !important;
    padding: 0 !important;
    &:hover {
      border: none !important;
    }
  }
}
.tips {
  color: var(--red-color);
  opacity: 0.6;
  padding: 110px;
}
.system-color {
  color: var(--system-color);
  font-weight: 600;
  font-size: 14px;
}
</style>
