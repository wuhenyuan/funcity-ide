<template>
  <el-dialog
    width="15%"
    destroy-on-close
    center
    :close-on-click-modal="false"
    :append-to-body="true"
    :modal="false"
    modal-class="dialog-modal project-dialog"
    title="项目设置"
  >
    <div class="project-setting-content">
      <div class="setting-content-title">
        自动保存缩略图
        <el-switch
          v-model="state.autoSavePic"
          class="switch-auto-save"
          @change="handleSave('autoSavePic', false, state.autoSavePic)"
        />
      </div>
      <div class="setting-content-title">初始视角</div>
      <ft-radio
        v-model="state.viewSaving"
        class="radio-group"
        :model-value="state.viewSaving"
        :list="state.viewsType"
        @change="handleSave('viewSaving', false, state.viewSaving)"
      />
      <el-button v-if="!state.viewSaving" class="cameraView purple" @click="getCameraView">
        拾取当前视角
      </el-button>
      <div v-if="!state.viewSaving" class="perspective-info">
        <div v-for="(item, index) in perspective" :key="index" class="perspective-info-item">
          <span class="info-label">{{ item.label }}</span>
          <ft-input
            v-model="state.perspectiveInfo[item.value]"
            type="number"
            :unit="item.unit"
            :min="item.min"
            :max="item.max"
            show-input
            :controls="true"
            size="small"
            @change="emit('saveViewer', state.perspectiveInfo)"
          />
        </div>
      </div>
      <div v-if="store.state.active.infoByApplication.cityWatermark" class="setting-content-title">
        启动水印
        <el-switch
          v-model="state.waterMark.show"
          class="switch-auto-save"
          @change="handleSave('waterMark', 'show', state.waterMark.show)"
        />
      </div>
      <div v-else>
        <el-button
          class="purple watermark-button"
          @click="openUniqueWindow(getEnv('VITE_APP_WEBSITE_PAY'))"
        >
          <span class="iconfont iconfont-qushuiyin fs-12"></span>
          去水印
        </el-button>
      </div>
      <template v-if="store.state.active.infoByApplication.cityWatermark && state.waterMark.show">
        <el-form-item label="内容">
          <ft-input
            v-model="state.waterMark.content"
            :controls="false"
            show-input
            @change="handleSave('waterMark', 'text', state.waterMark.content)"
          />
        </el-form-item>
        <el-form-item label="文本样式">
          <ft-label-type
            :font-family="state.waterMark.fontFamily"
            :font-size="state.waterMark.fontSize"
            :font-color="state.waterMark.fontColor"
            :global-alpha="state.waterMark.globalAlpha"
            :font-style="state.waterMark.fontStyle"
            :font-weight="state.waterMark.fontWeight"
            @update:fontStyle="(res) => handleSave('waterMark', res.name, res.value)"
          />
        </el-form-item>
        <el-form-item label="旋转角度">
          <ft-slider-input
            v-model="state.waterMark.rotate"
            class="direction-input"
            :max="180"
            :min="-180"
            :step="1"
            show-input
            @change="handleSave('waterMark', 'rotate', state.waterMark.rotate)"
          />
        </el-form-item>
      </template>
    </div>
  </el-dialog>
</template>

<script setup>
import { onMounted, reactive, watch, defineProps, defineEmits } from 'vue';
import { useStore } from 'vuex';
import { round } from 'lodash';
import { openUniqueWindow } from '@/utils/http';

const perspective = [
  { label: '经度', value: 'longitude', unit: '' },
  { label: '纬度', value: 'latitude', unit: '' },
  { label: '缩放层级', value: 'scalingLevels', unit: '', min: 0, max: 22 },
  { label: '旋转角度', value: 'rotation', unit: '°' },
  { label: '俯仰角度', value: 'pitch', unit: '°' }
];
const emit = defineEmits(['saveViewer', 'saveProject']);

const store = useStore();
const props = defineProps({
  data: Object
});
const state = reactive({
  autoSavePic: null,
  mapCenter: null,
  viewSaving: null,
  perspectiveInfo: {
    longitude: '',
    latitude: '',
    scalingLevels: '',
    rotation: '',
    pitch: ''
  },
  viewsType: [
    { value: true, label: '跟随保存更新' },
    { value: false, label: '锁定视角' }
  ],
  waterMark: {}
});
const getCameraView = () => {
  window.fteEditor.communication('getMapViewer', {}, (view) => {
    if (view.log) return;
    state.mapCenter = view;
    const isChanged =
      JSON.stringify(state.mapCenter) !== JSON.stringify(props.data.options.viewpoint.roams[0]);
    if (!state.viewSaving && isChanged) {
      emit('saveViewer', state.mapCenter);
    }
    window.cityMgr.viewer.app.defaultView = state.mapCenter;
  });
};

const handleSave = (name, childName, val) => {
  if (childName) {
    state[name][childName] = val;
  }
  store.commit('updateActiveField', {
    fields: [name],
    values: state[name]
  });
  emit('saveProject', state);
};
onMounted(() => {
  state.autoSavePic = store.state.active.autoSavePic;
  state.viewSaving = store.state.active.viewSaving;
  state.waterMark = store.state.active.waterMark;
  const [lockViewPoint] = props.data.options.viewpoint.roams;
  state.mapCenter = lockViewPoint;
});
watch(
  () => state.mapCenter,
  (val) => {
    const [longitude, latitude] = val.center;
    state.perspectiveInfo.longitude = longitude;
    state.perspectiveInfo.latitude = latitude;
    state.perspectiveInfo.scalingLevels = val.zoom;
    state.perspectiveInfo.rotation = round(val.bearing, 2);
    state.perspectiveInfo.pitch = val.pitch.toFixed(2);
  }
);
</script>

<style lang="scss">
.project-dialog {
  .el-dialog--center {
    margin: 120px 350px 50px auto !important;
    pointer-events: auto;
    border: 1px solid #3e4049;
    .el-dialog__header {
      padding: 10px 16px;
      position: relative;
      background: #242630;
      border-bottom: 1px solid #3e4049;
      margin-right: 0;
      .el-dialog__title {
        opacity: 0.9;
        font-family: PingFangSC-Medium, sans-serif;
        font-weight: 500;
        font-size: 12px;
        color: var(--ft-color-white) !important;
        line-height: 12px;
      }
      .el-dialog__headerbtn {
        top: 0;
        width: 41px;
        height: 41px;
      }
    }
    .el-dialog__body {
      padding: 10px 20px;
      background: #242630;
      .el-input {
        border: 1px solid #393b4a !important;
      }
      .project-setting-content {
        .setting-content-title {
          color: hsla(0, 0%, 100%, 0.9);
          line-height: 30px;
          .switch-auto-save,
          .el-checkbox {
            margin-left: 20px;
          }
        }
        .watermark-button {
          padding: 0 5px;
          border-radius: 5px;
          height: 26px;
        }
      }
      .radio-group {
        display: block !important;
        .el-radio {
          display: block !important;
          .el-radio__label {
            font-size: 12px;
          }
        }
      }
      .cameraView {
        position: absolute;
        top: 145px;
        left: 120px;
        border-radius: 5px !important;
        padding: 0 20px;
        height: 25px;
        line-height: 25px;
        font-size: 14px;
        &:active {
          transform: scale(0.8);
        }
      }
      .perspective-info {
        margin: 10px 0;
      }
      .perspective-info-item:not(:first-child) {
        margin-top: 10px;
      }
      .el-input-number {
        background-color: #1b1e25 !important;
        box-sizing: border-box;
        border-radius: 4px;
        span[role='button'] {
          width: 20px;
          background: transparent !important;
        }
      }
      .perspective-info-item {
        display: flex;
        .info-label {
          margin-left: 22px;
          display: inline-flex;
          align-items: center;
          width: 50px;
          margin-right: 10px;
          text-align: left;
          opacity: 0.7;
          font-size: 12px;
          font-family: PingFangSC, PingFangSC-Regular, sans-serif;
          font-weight: 400;
          color: var(--ft-color-white);
          flex-shrink: 0;
        }
        .ft-input {
          width: 10em;
          .el-input__wrapper {
            padding: 0 7px;
          }
        }
        .el-input-number__decrease {
          top: 11px;
        }
        .inputBox .unit {
          top: 10% !important;
          right: 20% !important;
        }
      }
      .el-form-item {
        margin-bottom: 10px;
        padding: 0;
        .el-form-item__label {
          padding-left: 0 !important;
          justify-content: flex-start;
          min-width: 4rem;
          opacity: 0.7;
          font-size: 12px;
          font-family: PingFangSC, PingFangSC-Regular, sans-serif;
          font-weight: 400;
          color: var(--ft-color-white);
        }
        .el-form-item__content {
          padding-right: 0;
        }
        .el-input__wrapper {
          padding-left: 10px;
          .el-input__inner {
            padding: 0 !important;
          }
        }
        .el-select {
          border: none !important;
          background: #1b1e25 !important;
        }
      }
      .el-slider {
        width: 100%;
        margin-right: 10px;
        .el-slider__bar {
          background: var(--system-linear-color);
          opacity: 0.8;
        }
        .el-slider__button {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          cursor: pointer;
          border: 2px solid rgb(100, 44, 255);
        }
      }
      .direction-input {
        .el-input__wrapper {
          padding: 0 30px 0 10px;
        }
        .el-input-number__decrease {
          top: 16px;
        }
      }
    }
  }
}
.dialog-modal {
  pointer-events: none;
}
</style>
