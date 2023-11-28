<!--
 * @Author: your name
 * @Date: 2023-04-23 14:08:27
 * @LastEditTime: 2023-11-28 15:32:41
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\upload.vue
-->
<template>
  <div class="local-upload">
    <el-upload
      :class="{ 'item-upload': true, 'not-allowed': disabled }"
      ref="uploadRef"
      drag
      action="#"
      :auto-upload="false"
      :show-file-list="false"
      :on-change="handleChange"
      :accept="acceptList"
    >
      <div class="promptBox" v-if="fileFlag">
        <img
          v-if="
            uploadOption.url
              ? uploadOption.url.indexOf('.glb') !== -1 || uploadOption.url.indexOf('.gltf') !== -1
              : fileList[0] &&
                (fileList[0].name.indexOf('.glb') !== -1 || fileList[0].name.indexOf('.glb') !== -1)
          "
          class="el-icon-upload-x"
          :src="getTypeIcons('modal')"
          alt=""
        />
        <img
          v-else
          class="el-icon-upload-x"
          :src="uploadOption.url ? uploadOption.url : getTypeIcons()"
          alt=""
        />
        <div class="el-upload__text">点击更换文件</div>
      </div>
      <div class="promptBox" v-else>
        <img class="el-icon-upload-x" :src="getTypeIcons()" alt="" />
        <div class="el-upload__text">
          <span class="text-tip">单击或拖放文件至此处进行上传</span>
        </div>
      </div>
    </el-upload>
    <a class="el-icon-close close" href="#" @click="deleteFile" v-if="uploadOption.url"></a>
  </div>
</template>
<script>
import { setMinioUrl } from '@/config';
import { getVideoBase64 } from '@/config/baseSetting';
import { ElMessage } from 'element-plus';
import csv from '@/assets/images/table/csv.png';
import xls from '@/assets/images/table/xls.png';
import shp from '@/assets/images/table/shp.png';
import json from '@/assets/images/table/json.png';
import modal from '@/assets/images/assets-icon-modal.png';

export default {
  name: 'SourceUpload',
  props: {
    option: Object,
    newReg: String,
    uploadIcon: String,
    accept: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      uploadOption: {},
      fileFlag: false,
      fileList: [],
      uploadType: '', // 上传类型
      uploadPercent: 0,
      reg: null,
      iconList: {
        csv,
        xls,
        xlsx: xls,
        shp,
        json,
        geojson: json,
        modal
      }
    };
  },
  watch: {
    newReg: {
      handler(val) {
        if (val) {
          this.reg = val;
        }
      },
      deep: true,
      immediate: true
    },
    option: {
      handler(val) {
        if (this.fileList?.length > 0) {
          return;
        }
        if (!val || !val.url) {
          this.uploadOption = {};
          this.fileFlag = false;
          return;
        }
        if (val.url === this.uploadOption.url) {
          return;
        }
        // 视频格式 视频reg：/(.mp4)|(.webm)/
        if (String(this.reg).indexOf('.mp4') !== -1 && this.reg.test(val.url)) {
          console.log('val.url', val.url, setMinioUrl(val.url));
          const vUrl = `${setMinioUrl(val.url)}?${new Date().getTime()}`;
          getVideoBase64(vUrl).then((vedioUrl) => {
            this.$set(this.uploadOption, 'url', vedioUrl);
          });
        } else {
          this.$set(this.uploadOption, 'url', `${setMinioUrl(val.url)}?${new Date().getTime()}`);
        }
        this.fileFlag = true;
        this.fileList = [];
      },
      immediate: true
    }
  },
  computed: {
    uploadAction() {
      return `/bi-system/avue/largeScreen/put-file`;
    },
    acceptList() {
      if (Array.isArray(this.accept)) {
        return this.accept.join(',');
      }
      return this.accept;
    }
  },
  methods: {
    setMinioUrl: (url) => setMinioUrl(url),
    getTypeIcons(type) {
      let params = this.uploadIcon ? this.uploadIcon : this.iconList.xlsx;
      if (type) {
        params = this.iconList[type];
      }
      return params;
    },
    handleChange(file) {
      if (!this.reg.test(file.name)) {
        ElMessage.error('上传文件类型不支持');
        return false;
      }
      this.fileFlag = true;
      this.fileList = [file];

      if (file?.raw?.type && file?.raw?.type.indexOf('video') !== -1) {
        getVideoBase64(URL.createObjectURL(file.raw)).then((vedioUrl) => {
          this.$set(this.uploadOption, 'url', vedioUrl);
        });
      } else if (file?.raw?.type === '') {
        this.$set(this.uploadOption, 'url', '');
      } else {
        this.$set(this.uploadOption, 'url', URL.createObjectURL(file.raw));
      }
      this.$emit('onSuccess', this.fileList[0]);
      return true;
    },
    deleteFile() {
      this.$set(this.uploadOption, 'url', '');
      this.$emit('onSuccess', null);
    }
  }
};
</script>
<style lang="scss">
$assets: '~@/assets';
.not-allowed {
  cursor: not-allowed !important;
  & > div {
    pointer-events: none;
  }
}
.local-upload,
.item-upload {
  width: 100%;
  height: 100%;
  font-size: 12px;
  .el-upload,
  .el-upload-dragger {
    height: 100%;
    width: 100%;
    background: #0f1014;
    border: none;
    border-radius: 4px;
  }
  .el-upload-dragger {
    display: flex;
    justify-content: center;
    flex-direction: column;
    padding: 10px !important;
    box-sizing: border-box;
  }
  .promptBox {
    width: 100%;
    height: 100%;
    .el-icon-upload-x {
      font-size: 40px;
      // width: 100px;
      height: calc(100% - 20px);
      margin: 0 auto;
      object-fit: fill;
    }
  }

  .text-progress {
    width: 50%;
    margin: 1px auto;
  }
  .el-upload__text {
    color: #ffffff;
    line-height: 1;
    font-size: 12px;
    .text-name {
      color: #9483ff;
    }
    .text-tip {
      color: #848484;
    }
  }
  .close {
    cursor: pointer;
    position: absolute;
    font-size: 20px;
    color: #ffffff;
    top: 5px;
    right: 3px;
    &:hover {
      color: #9483ff;
    }
  }
}
</style>
