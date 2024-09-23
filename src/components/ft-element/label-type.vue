<template>
  <div class="layer-type">
    <ft-select v-model="newFontFamily" :dic="sysFontFamily" />
    <div class="flex mid-line">
      <ft-input
        type="number"
        unit="px"
        :min="0"
        :max="100"
        v-model="newFontSize"
        class="font-size-input"
      />
      <ft-input
        type="number"
        class="opacity-input"
        unit="%"
        :min="0"
        :max="100"
        v-model="newGlobalAlpha"
      />
    </div>
    <div class="flex mid-line">
      <ft-color-picker v-if="fontColor" format="rgb" showInput v-model="newFontColor" />
    </div>
    <div class="flex" :style="{ marginTop: fontColor ? '' : '12px' }">
      <div :class="{ button: true, btn_active: !state.isFontWeight }" @click="changeFontWeight">
        <i class="iconfont-cuti"></i>
      </div>
      <div :class="{ button: true, btn_active: !state.isFontStyle }" @click="changeFontStyle">
        <i class="iconfont-zitixieti"></i>
      </div>
      <ft-input
        v-if="type === 'table'"
        type="number"
        v-model="newLetterSpacing"
        unit="px"
        bottomLabel="字距"
        :controls="false"
      />
      <ft-input
        type="number"
        v-if="type === 'table'"
        v-model="newLineHeight"
        unit="px"
        bottomLabel="行距"
        :controls="false"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, defineProps, defineEmits } from 'vue';
import { sysFontFamily } from '@/option/layerConfig';

// eslint-disable-next-line sonarjs/no-duplicate-string
const emit = defineEmits(['update:fontStyle']);

const props = defineProps({
  fontFamily: String,
  fontSize: Number,
  globalAlpha: Number,
  fontColor: String,
  colorField: String,
  fontWeight: String,
  fontStyle: String,
  letterSpacing: String,
  lineHeight: String,
  type: {
    type: String,
    default: 'normal'
  }
});
const fontStyleProperties = [
  { key: 'fontFamily', name: 'fontFamily' },
  { key: 'fontColor', name: 'fontColor' },
  { key: 'fontSize', name: 'fontSize' },
  { key: 'letterSpacing', name: 'letterSpacing' },
  { key: 'lineHeight', name: 'lineHeight' }
];
const computedProperties = {};
fontStyleProperties.forEach(({ key, name }) => {
  computedProperties[`new${name.charAt(0).toUpperCase() + name.slice(1)}`] = computed({
    get() {
      return props[key];
    },
    set(val) {
      emit('update:fontStyle', { name, value: val });
    }
  });
});
const { newFontFamily, newFontColor, newLetterSpacing, newLineHeight } = computedProperties;
const newFontSize = computed({
  get() {
    return Number(props?.fontSize.slice(0, -2));
  },
  set(val) {
    emit('update:fontStyle', { name: 'fontSize', value: `${val}px` });
  }
});
const newGlobalAlpha = computed({
  get() {
    return props.globalAlpha * 100;
  },
  set(val) {
    emit('update:fontStyle', { name: 'globalAlpha', value: val * 0.01 });
  }
});
const state = reactive({
  newFontWeight: '',
  newFontStyle: '',
  isFontWeight: true,
  isFontStyle: true
});

const changeFontWeight = () => {
  state.isFontWeight = !state.isFontWeight;
  state.newFontWeight = state.isFontWeight ? 'normal' : 'bolder';
  emit('update:fontStyle', { name: 'fontWeight', value: state.newFontWeight });
};
const changeFontStyle = () => {
  state.isFontStyle = !state.isFontStyle;
  state.newFontStyle = state.isFontStyle ? 'normal' : 'italic';
  emit('update:fontStyle', { name: 'fontStyle', value: state.newFontStyle });
};
</script>

<style lang="scss">
.layer-type {
  .vc-color-wrap {
    width: 35px;
    height: 30px;
    background: #181b24;
    border-radius: 4px 4px 4px 4px;
    opacity: 0.8;
    border: 1px solid #393b4a;
  }
  .el-select {
    width: 100% !important;
  }
  .inputBox {
    margin-left: 0;
  }
  .button + .inputBox {
    margin-right: 15px;
  }
  .el-input-number {
    .el-input-number__decrease,
    .el-input-number__increase {
      width: 20px;
    }
  }
  .mid-line {
    margin: 12px 0;
    line-height: 24px;
    .el-input__inner {
      padding: 0 10px;
    }
    .el-input-number__decrease {
      top: 16px;
    }
    .opacity-input {
      margin-left: 10px;
      & .unit {
        top: 3px;
        right: 30% !important;
      }
      .el-input__wrapper {
        padding: 0 40px 0 10px !important;
      }
    }
    .font-size-input {
      .el-input__wrapper {
        padding: 0 40px 0 10px !important;
      }
      & .unit {
        top: 2px;
        right: 30% !important;
      }
    }
  }
  .button {
    min-width: 25px;
    height: 25px;
    background: #181b24;
    border-radius: 4px 4px 4px 4px;
    opacity: 0.8;
    border: 1px solid #393b4a;
    font-size: 16px;
    font-family: Source Han Sans CN-Normal, Source Han Sans CN;
    font-weight: 400;
    color: #ffffff;
    line-height: 25px;
    text-align: center;
    cursor: pointer;
    &:nth-child(1) {
      margin-right: 12px;
    }
    &:nth-child(2) {
      font-style: italic;
      margin-right: 12px;
    }
  }
  .btn_active {
    border-color: #642cff;
    color: #642cff;
  }
}
</style>
