<!--
 * @Author: your name
 * @Date: 2022-04-18 00:50:18
 * @LastEditTime: 2023-10-12 16:35:08
 * @LastEditors: su
 * @Description: 基于element-plus封装的form表单组件 仅包含form-item内容，可进行自定义增加目前支持
 * input、input-number、textarea、color-picker、switch、slider、select、imgList、date、upload
 * @FilePath: \funcity-ide\src\components\common\ft-form\customForm.vue
-->
<template>
  <div class="flex flex-wrap">
    <template v-if="styleFormData">
      <el-form-item
        v-for="(item, index) in formInfo"
        :key="index"
        :label="`${item.name ? item.name + '：' : ''}`"
        label-width="150px"
        :prop="item.rule ? item.model : ''"
        :rules="item.rule || []"
        :style="{ flex: item.width ? '1 0 100%' : '1 0 50%' }"
        :class="[{ 'form-append': item.append, 'form-prepend': item.prepend }]"
      >
        <template v-if="item.type === 'input'">
          <el-input
            placeholder="请输入"
            v-if="item.type === 'input'"
            v-model="styleFormData[item.model]"
          >
            <template v-if="item.append" #append>
              {{ item.append }}
            </template>
            <template v-if="item.prepend" #prepend>
              {{ item.prepend }}
            </template>
          </el-input>
        </template>
        <template v-if="item.type === 'input-number'">
          <el-input-number
            :size="item.size || 'default'"
            v-model="styleFormData[item.model]"
            :min="item.min"
            :max="item.max"
            controls-position="right"
          />
        </template>
        <template v-if="item.type === 'textarea'">
          <el-input v-model="styleFormData[item.model]" type="textarea" />
        </template>
        <template v-if="item.type === 'color-picker'">
          <el-color-picker v-model="styleFormData[item.model]" />
        </template>
        <template v-if="item.type === 'switch'">
          <el-switch v-model="styleFormData[item.model]" />
        </template>
        <template v-if="item.type === 'slider'">
          <el-slider
            :step="item.step"
            :max="item.max"
            v-model="styleFormData[item.model]"
            class="item-value"
            :show-input="item.showInput || false"
          ></el-slider>
        </template>
        <template v-if="item.type === 'select'">
          <el-select
            ref="selectRef"
            popper-class="fengcheng-select"
            v-model="styleFormData[item.model]"
            style="width: 100%"
            placeholder="请选择"
            v-if="item.data"
            teleported="false"
            @change="handleSelect($event, item)"
          >
            <el-option
              v-for="(oItem, oIndex) in item.data"
              :key="oIndex"
              :label="oItem.label"
              :value="oItem.value || ''"
            >
            </el-option>
          </el-select>
        </template>
        <!-- 自定义图片列表，可自行修改优化 -->
        <template v-if="item.type === 'imgList'">
          <el-card class="imgList-box flex" v-if="item.data">
            <el-scrollbar>
              <img
                @click="handleClickImg(item, subItem[0], subIndex)"
                :class="`${styleFormData[item.model] === subItem[0] ? 'active' : ''}`"
                v-for="(subItem, subIndex) in item.data"
                :key="subIndex"
                :src="subItem[1]"
                :alt="subItem[0]"
              />
            </el-scrollbar>
          </el-card>
        </template>
        <template v-if="item.type === 'date'">
          <!-- <el-config-provider :locale="zhCn"> -->
          <el-date-picker
            v-model="styleFormData[item.model]"
            type="date"
            :placeholder="item.label ? styleFormData[item.label] : '选择时间'"
            style="width: 100%"
          />
          <!-- </el-config-provider> -->
        </template>
        <template v-if="item.type === 'upload'">
          <template v-if="item.isDrag">
            <el-upload id="file" class="filepath" drag multiple :accept="item.accept">
              <!-- @change="handleUpload($event, item)" -->
              <i class="iconfont iconfont-daoru1"></i>
              <div class="el-upload__text" v-html="item.text"></div>
              <template #tip v-if="item.tip">
                <div class="el-upload__tip">{{ item.tip }}</div>
              </template>
            </el-upload>
          </template>
          <template v-else>
            <el-button class="iconfont icondaoru" @click="handleAction()">上传数据</el-button>
            <img
              v-if="item.uploadType === 'img' && (imageUrl || styleFormData[item.model])"
              :src="imageUrl || styleFormData[item.model]"
              class="avatar"
              style="height: 100px; height: 100px; object-fit: contain"
            />
            <input
              @change="changepic($event, item.model)"
              id="file"
              class="filepath"
              type="file"
              multiple="multiple"
              :accept="item.accept"
              hidden
            />
          </template>
        </template>
      </el-form-item>
    </template>
  </div>
</template>

<script setup>
import { ref, defineProps, nextTick, watch, onMounted, defineEmits } from 'vue';
// import zhCn from 'element-plus/lib/locale/lang/zh-cn';
import { ElMessage } from 'element-plus';

const selectRef = ref('');
const emits = defineEmits(['select']);
const props = defineProps({
  // 配置 类别区分
  config: {
    type: Object,
    default: () => {}
  },
  // 传输数据
  formData: { type: Object }
});
const formInfo = ref(props.config);
const styleFormData = ref(props.formData);
const imageUrl = ref(null);

// 上传按钮
const changepic = (res, model) => {
  const file = res.target;
  if (file.size > 1024 * 1024 * 5) {
    ElMessage({ type: 'error', message: '图片大小不得超过5M' });
    return;
  }
  if (file.files && file.files[0]) {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const upload = evt.target.result;
      imageUrl.value = upload;
      // const formData = new FormData()
      // formData.append(model, base64toFile(upload))
      // 赋值到相应位置
      styleFormData.value[model] = upload;
    };
    reader.readAsDataURL(file.files[0]);
  }
};
const handleSelect = (res, model) => {
  emits('select', { name: model, value: res });
};
// const handleUpload = (res, model) => {
//   console.log(
//     '%c [ handleUpload ]-190',
//     'font-size:13px; background:#4347b2; color:#878bf6;',
//     res,
//     model
//   );
// };
const handleAction = () => {
  nextTick(() => {
    const fileDom = document.getElementById('file');
    fileDom.dispatchEvent(new MouseEvent('click'));
  });
};

watch(
  () => [props.config, props.formData],
  ([res, res1]) => {
    if (res) formInfo.value = res;
    if (res1) styleFormData.value = res1;
  },
  { deep: true }
);
// 符号图标点击
const handleClickImg = (item, name) => {
  styleFormData.value[item.model] = name;
};
onMounted(() => {
  if (props.data) {
    styleFormData.value = props.data;
  }
});
</script>

<style lang="scss" scoped>
.imgList-box {
  width: 100%;
  min-height: 50px;
  max-height: 300px;
  img {
    padding: 0 5px;
    cursor: pointer;
    &.active {
      border: 1px #000 dashed;
    }
  }
}
.avatar {
  width: 100%;
  object-fit: contain;
  background: rgb(204 204 204 / 20%);
}

.el-form-item {
  flex: 1 0 50%;
  height: 36px;
  float: left;
}
:deep(.el-form-item__label) {
  font-family: SourceHanSansSCVF;
  font-size: 14px;
  font-weight: normal;
  font-stretch: normal;
  line-height: 47px;
  letter-spacing: 0px;
  color: #b1d6fc;
}

:deep(.el-input) {
  width: 100%;
  line-height: 34px;
  .el-input__icon {
    line-height: 36px;
  }
  &.is-disabled .el-input__inner {
    background: rgba(177, 214, 252, 0.5);
  }
  .el-input__inner {
    height: 36px;
    line-height: 34px;
    background: rgba(177, 214, 252, 0.1);
    border: 1px solid #b1d6fc;
    border-radius: 4px;
    font-size: 14px;
    font-family: SourceHanSansCN;
    color: #fff;
    &::placeholder {
      color: rgba(177, 214, 252, 0.5);
    }
  }
  .el-input__wrapper {
    padding: 0;
  }
  .el-input-group--append {
    :deep(.el-input__inner) {
      border-right: none !important;
    }
  }
  .el-input-group__append {
    color: #fff;
    border-left: none;
    background-color: rgba(177, 214, 252, 0.1) !important;
  }
}
:deep(.el-textarea__inner) {
  line-height: 24px;
  background: rgba(177, 214, 252, 0.1);
  border: 1px solid #b1d6fc;
  border-radius: 4px;
  font-size: 14px;
  font-family: SourceHanSansCN;
  color: #fff;
  &::placeholder {
    color: rgba(177, 214, 252, 0.5);
  }
}
:deep(.el-form-item__error) {
  top: 80%;
}
:deep(.el-select) {
  .el-input__wrapper {
    padding: 1px 11px;
  }
}
.form-append {
  :deep(.el-input) {
    display: flex;
    height: 100%;
    .el-input__suffix {
      right: 0 !important;
    }
    .el-input-group__prepend {
      background-color: transparent !important;
      border: none;
      border-top-left-radius: 4px;
      border-bottom-left-radius: 4px;
      border: 1px solid #b1d6fc;
      border-right: none;
      .el-input__inner {
        height: 100%;
        padding: 0;
        text-align: center;
        font-size: 16px;
        color: #fff;
        border-top-left-radius: 4px;
        border-bottom-left-radius: 4px;
        border: none;
        background-color: transparent !important;
      }
    }
    .el-input__inner {
      height: 100% !important;
      border: 1px solid #b1d6fc;
      border-right: none;
    }
    .el-input-group__append {
      border: none;
      border-top-right-radius: 4px;
      border-bottom-right-radius: 4px;
      border: 1px solid #b1d6fc;
      border-left: none;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: -1px;
      background-color: rgba(177, 214, 252, 0.1) !important;
    }
  }
}
.filepath {
  width: 100%;
}
:deep(.el-upload) {
  .el-upload-dragger {
    background-color: #0f1014 !important;
    color: var(--white-color);
    border: 1px solid #393b4a !important;
  }
}
</style>
