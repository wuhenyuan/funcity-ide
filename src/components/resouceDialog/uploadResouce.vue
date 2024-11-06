<!--
 * @Author: Su
 * @Date: 2024-03-05 14:38:25
 * @LastEditTime: 2024-04-08 17:43:26
 * @LastEditors: su
 * @Description: 资源上传弹窗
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
            :list="state.typeList"
          ></ft-radio>
        </el-form-item>
        <!-- <div class="tips" v-if="formData.resourceType === 0">*模型文件必须小于100M</div> -->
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
                <div
                  class="shapeFile-area"
                  v-if="formData.resourceType === 4 && state.zipContent.length > 0"
                >
                  <div class="folder ml-8">
                    <span class="iconfont uinnova iconfont-zip mr-4"></span>
                    {{ formData.fileName }}
                  </div>
                  <div class="flex flex-wrap folder-content">
                    <div
                      class="folder-item pl-10 ml-24"
                      v-for="item in state.zipContent"
                      :key="item"
                    >
                      <span class="iconfont uinnova iconfont-picture mr-4"></span>
                      {{ item }}
                    </div>
                  </div>
                </div>
                <template v-else>
                  <!-- 模型 -->
                  <img class="upload-view" v-if="formData.resourceType === 0" :src="modelImg" />
                  <!-- 图片 -->
                  <img
                    class="upload-view"
                    v-else-if="formData.resourceType === 1"
                    :src="getFileUrl(formData.file)"
                  />
                  <!-- 视频 -->
                  <img
                    class="upload-view"
                    v-else-if="formData.resourceType === 2"
                    :src="formData.file"
                  />
                  <!-- hdr -->
                  <div
                    class="upload-view"
                    :style="{ backgroundImage: `url(${state.hdrPreview})` }"
                    v-else-if="formData.resourceType === 3"
                  />
                  <img class="upload-view" v-else src="@img/bg/default_content_item.png" alt="" />
                </template>
              </template>
              <div v-else class="el-upload__text flex flex-center flex-wrap">
                <img src="@/assets/images/assets-upload.png" />
                <span class="upload-tip flex-100">
                  单击或拖放文件至此处进行上传 <br />
                  <span class="tip" v-if="state.tip">{{ state.tip }}</span>
                </span>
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
              <!-- <h5 class="mb-20">1.准备图片组</h5> -->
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
                  <li class="pl-10 ml-24" v-for="item in state.zipRule" :key="item">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    {{ item }}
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
              <div v-else class="el-upload__text">
                <div class="file-name folder ml-8">
                  <span class="iconfont uinnova iconfont-zip mr-4"></span>
                  {{ formData.fileName }}
                </div>
                <ul class="file-item">
                  <li v-for="item in state.zipContent" :key="item" class="pl-10 ml-24">
                    <span class="iconfont uinnova iconfont-picture mr-4"></span>
                    {{ item }}
                  </li>
                </ul>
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
import { computed, defineEmits, defineProps, onBeforeUnmount, reactive, watch } from 'vue';
import { useStore } from 'vuex';
import { fileToBase64, getFileUrl, getVideoBase64, readAndUnzip } from '@/utils/file';
import { getFileType } from '@/utils/util';
import { minioUploadFile } from '@/api/build';
import modelImg from '@/assets/images/assets-icon-modal.png';
import { acceptList, acceptTypeList } from '@/option/config';
import { ElMessage } from 'element-plus';
import { uniq, without, intersection } from 'lodash';
import { getImageFromHdr } from '@/utils/hdrToImage';
import { getUsedSize, roleEquitiesMessage } from '@/option/applicationConfig';

const store = useStore();
const emits = defineEmits(['update:modelValue', 'close']);
const props = defineProps({
  modelValue: { type: String },
  title: { type: String, default: '上传素材' },
  resourceType: { type: [Number, String], default: 0 },
  formInfo: {
    type: Object,
    default: () => {}
  }
});

const state = reactive({
  uploadList: [],
  uploadFile: '',
  videoCover: '',
  typeList: [],
  tip: '',
  zipRule: ['right.jpg', 'left.jpg', 'bottom.jpg', 'top.jpg', 'front.jpg', 'back.jpg'],
  ruleName: ['right', 'left', 'bottom', 'top', 'front', 'back'],
  zipContent: [],
  hdrPreview: null
});
const formData = reactive({
  resourceType: null,
  file: '',
  uploadSrc: '',
  fileName: ''
});
const accept = computed(() => {
  return acceptList[formData.resourceType]?.toString();
});
// 切换类型选择
const handleRadio = () => {
  formData.file = '';
  formData.fileName = '';
  const data = state.typeList.filter((item) => item.value === formData.resourceType);
  state.tip = data && data[0].tip ? data[0].tip : '';
};
// 关闭
const handleClose = () => {
  emits('close', true);
};
const initFile = () => {
  formData.file = '';
  formData.fileName = '';
  state.zipContent = [];
  state.uploadFile = '';
};
/**
 * @method 验证天空盒压缩包是否符合
 * @param file zipFile
 * 1.天空盒压缩包内不需要文件夹
 * 2.天空盒名称必须完全匹配
 * 3.天空盒内图片格式支持png、jpg
 */
const skyBoxZip = async (file) => {
  try {
    const zipList = await readAndUnzip(file);
    const zipFileName = Object.keys(zipList.files);
    // 验证是否是文件夹
    const isDir = zipFileName.filter((item) => {
      return zipList.files[item].dir;
    });
    if (isDir.length > 0) {
      ElMessage.error('压缩包内格式错误，请按规则上传!');
      initFile();
    } else {
      const fileNameArr = [];
      const fileTypeArr = [];
      zipFileName.forEach((item) => {
        const d = item.split('.');
        fileNameArr.push(d[0]);
        fileTypeArr.push(d[1]);
      });
      // 校验文件名是否完全匹配
      const sortedFiles = fileNameArr.sort();
      // 校验文件类型
      const sortedFilesType = without(uniq(fileTypeArr), 'png', 'jpg');
      if (sortedFilesType.length > 0) {
        ElMessage.error('请检查压缩包内文件类型是否符合规则!');
        initFile();
        return;
      }
      const sortedRule = state.ruleName.slice().sort();
      // 文件名符合规则
      if (JSON.stringify(sortedFiles) === JSON.stringify(sortedRule)) {
        formData.file = file;
        formData.fileName = file.name;
        state.zipContent = zipFileName;
        state.uploadFile = file;
      } else {
        ElMessage.error('请检查文件名是否符合规则!');
        initFile();
      }
    }
  } catch {
    ElMessage.error('请检查压缩包文件是否符合规则！');
    initFile();
  }
};
/**
 * @method 校验shapefile
 * @param file
 * shape文件不得超过100M
 * 一个shapefile实际上由至少三个必要的文件组成：
 * .shp（存储几何数据）、
 * .shx（索引文件，加速访问.shp文件中的几何数据）、
 * .dbf（存储属性数据的dBASE表格）
 * 通常会有一个.prj文件与shapefile关联，用于存储坐标系统信息
 */
const shapeFileZip = async (file) => {
  try {
    const maxSize = file.size / 1024 / 1024 > 100;
    if (maxSize) {
      initFile();
      ElMessage.error('shape文件必须小于100M');
    }
    const shapeList = await readAndUnzip(file);
    const fileNames = Object.keys(shapeList.files);
    const rules = ['shp', 'shx', 'dbf', 'prj'].sort();
    // 获取文件类型数组
    const fileTypeArr = uniq(fileNames.map((item) => item.split('.')[1]));
    if (JSON.stringify(intersection(rules, fileTypeArr).sort()) !== JSON.stringify(rules.sort())) {
      initFile();
      ElMessage.error('请检查压缩包内容');
    } else {
      formData.file = file;
      formData.fileName = file.name;
      state.zipContent = fileNames;
      state.uploadFile = file;
    }
  } catch {
    initFile();
    ElMessage.error('请检查压缩包内容');
  }
};

const uploadFile = async (options) => {
  if (!accept.value.includes(getFileType(options.file.name))) {
    initFile();
    ElMessage.error('请检查上传文件格式！');
    return;
  }
  if (formData.resourceType < 0) return;
  const { file } = options;
  switch (formData.resourceType) {
    case 1: {
      const base64file = await fileToBase64(file);
      formData.file = base64file;
      formData.fileName = file.name;
      state.uploadFile = file;
      break;
    }
    case 2: {
      getVideoBase64(URL.createObjectURL(options.file)).then((res) => {
        state.videoCover = res;
        formData.file = res;
        formData.fileName = file.name;
        state.uploadFile = file;
      });
      break;
    }
    // 天空盒
    case 5: {
      skyBoxZip(file);
      break;
    }
    // shape
    case 6: {
      shapeFileZip(file);
      break;
    }
    default:
      // 当前为矢量shp文件
      if (formData.resourceType === 4 && file.type === 'application/zip') {
        shapeFileZip(file);
      } else if (formData.resourceType === 3) {
        getImageFromHdr(URL.createObjectURL(file)).then((res) => {
          state.hdrPreview = res;
        });
      }
      formData.file = file;
      formData.fileName = file.name;
      state.uploadFile = file;
      break;
  }
};
const handleSubmit = () => {
  if (!state.uploadFile) {
    ElMessage.error('请选择数据上传');
    return;
  }
  const formdata = new FormData();
  let params = {
    name: formData.fileName,
    file: state.uploadFile,
    // 分组id 全部数据时分组id传空不可传-2
    groupId: Number(formData.uploadSrc) >= 0 ? formData.uploadSrc : '',
    // 资源类型 0.三维模型,1.图片,2.视频，3.材质贴图，4.GEOJSON ，5：天空盒
    resourceType: String(formData.resourceType),
    fileType: '4', // 4 城市编辑器
    applicationCode: 'City'
  };
  if (state.hdrPreview) params = { ...params, hdrPreviewImg: state.hdrPreview };
  Object.keys(params).forEach((item) => {
    formdata.append(item, params[item]);
  });
  minioUploadFile(formdata, true).then((res) => {
    const { result, code } = res.data;
    if (code === 200) {
      if (Array.isArray(props.accept)) {
        result.forEach((item) => {
          emits('change', emits(`update:modelValue`, item.url));
        });
      } else emits('change', emits(`update:modelValue`, result.url));
      emits('close');
      getUsedSize().then((assetData) => {
        store.commit('updateActiveField', {
          fields: ['userAssetSize'],
          values: [{ useSize: assetData.useSize, totalSize: assetData.totalSize }]
        });
      });
    } else if (code === 986) {
      roleEquitiesMessage({ msg: res.data.message, btn: '立即升级', cancelBtn: '取消' });
    } else {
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
watch(
  () => props.resourceType,
  (n) => {
    const type = typeof n !== 'object' ? [n] : n;
    state.typeList = [];
    type.forEach((item) => {
      state.typeList.push(acceptTypeList[Number(item)]);
    });
    state.tip = state.typeList && state.typeList[0].tip ? state.typeList[0].tip : '';
    formData.resourceType = state.typeList[0].value;
  },
  { immediate: true }
);
onBeforeUnmount(() => {
  state.hdrPreview = null;
});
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
  line-height: normal !important;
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
    background-position: center;
    background-size: contain;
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
  color: var(--system-tip-color);
  opacity: 0.6;
  padding-left: 110px;
  margin-top: -16px;
  margin-bottom: 10px;
}
.system-color {
  color: var(--system-color);
  font-weight: 600;
  font-size: 14px;
}
:deep(.el-radio) {
  min-width: 80px !important;
  // padding-right: 20px;
  width: fit-content !important;
}
.shapeFile-area {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 10px;
  text-align: left;
  overflow: auto;
  pointer-events: none;
  .folder-content {
    justify-content: space-around;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
  }
  .folder-item {
    flex: 1 0 calc(50% - 50px);
  }
}
</style>
