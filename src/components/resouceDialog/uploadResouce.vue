<!--
 * @Author: Su
 * @Date: 2024-03-05 14:38:25
 * @LastEditTime: 2024-03-07 11:32:33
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
          <ft-radio v-model="formData.type" :list="state.typeList"></ft-radio>
        </el-form-item>
        <template v-if="formData.type !== 'zip压缩包'">
          <el-form-item label="上传文件:">
            <div class="upload-box">
              <ft-upload
                v-model="formData.zipFile"
                :multiple="false"
                :showFileList="false"
                :accept="accept"
                resourceType="-1"
              />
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
              <div class="example-area">
                <div class="folder ml-8">
                  <span class="iconfont uinnova iconfont-folder-open mr-4"></span>
                  skyImgFolder
                </div>
                <ul>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    negx.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    negy.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    negz.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    posx.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    posy.jpg
                  </li>
                  <li class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    posz.jpg
                  </li>
                </ul>
              </div>
            </div>
            <div class="upload-zip">
              <ft-upload
                v-model="formData.zipFile"
                :multiple="false"
                :showFileList="false"
                :accept="accept"
                resourceType="-1"
                :drag="true"
              />
              <span v-if="!formData.zipFile" class="upload-tip">单击或将【zip】文件拖动到此处</span>
            </div>
          </div>
        </template>
      </el-form>
    </div>
    <footer class="flex flex-justify-end">
      <el-button class="purple">取消</el-button>
      <el-button class="purple">确定</el-button>
    </footer>
  </ft-dialog>
</template>

<script setup>
import { computed, defineEmits, defineProps, reactive } from 'vue';

const emits = defineEmits(['update:modelValue']);
defineProps({
  modelValue: { type: String },
  title: { type: String, default: '上传素材' }
});
const state = reactive({
  typeList: [
    { id: 1, label: '图片', value: '图片' },
    { id: 2, label: '视频', value: '视频' },
    { id: 3, label: 'zip压缩包', value: 'zip压缩包' }
  ],
  acceptInfo: {
    图片: '.png,.jpg,.gif',
    视频: '.mp4,.webm',
    zip压缩包: '.zip'
  },
  uploadList: []
});
const formData = reactive({
  type: 'zip压缩包',
  zipFile: '',
  uploadSrc: '',
  fileName: ''
});

const accept = computed(() => {
  return state.acceptInfo[formData.type];
});
// 关闭
const handleClose = () => {
  emits('update:modelValue', false);
};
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
    :deep(.el-upload-dragger) {
      width: 100%;
      height: 100%;
      border: none;
    }
    .upload-tip {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-items: center;
      justify-content: center;
      text-align: center;
      color: var(--white-color);
      opacity: 0.8;
      pointer-events: none;
    }
  }
}
</style>
