<template>
  <el-dialog
    class="beginner-dialog"
    width="30%"
    destroy-on-close
    center
    :close-on-click-modal="false"
    :show-close="false"
    title="欢迎来到新手向导"
    top="32vh"
  >
    <p class="description">FunCity是一款创建3D城市的web端工具。简单好用，仅需3步。</p>
    <div class="steps">
      <div v-for="(item, index) in steps" :key="index" class="step">
        <div class="step-icon">
          <img :src="item.img" alt="" :width="32" />
        </div>
        <div class="step-info">
          {{ item.info }}
        </div>
      </div>
    </div>
    <slot name="footer">
      <div class="footer">
        <el-checkbox label="不再提示" value="不再提示" />
        <div>
          <el-button class="skip" @click="emit('closeDriver')">跳过</el-button>
          <el-button class="purple start-driver" type="primary" @click="handleStartDriver">
            开始
          </el-button>
        </div>
      </div>
    </slot>
  </el-dialog>
</template>

<script setup>
import { defineEmits, defineProps } from 'vue';
import insert from '@/assets/images/icon/insert.png';
import edit from '@/assets/images/icon/edit.png';
import upload from '@/assets/images/icon/upload.png';
// eslint-disable-next-line import/no-extraneous-dependencies
import { driver } from 'driver.js';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'driver.js/dist/driver.css';

const steps = [
  { info: '1.插入数据', img: insert },
  { info: '2.编辑数据和效果', img: edit },
  { info: '3.导出', img: upload }
];

const props = defineProps({
  stepsCityGuide: {
    type: Array
  },
  stepsEditorGuide: {
    type: Array
  }
});

const emit = defineEmits(['startDriver', 'closeDriver']);

const handleStartDriver = () => {
  const showGuide = JSON.parse(localStorage.getItem('showGuide'));
  window.cityGuideDriver = driver({
    showProgress: false,
    allowClose: false,
    prevBtnText: '上一步',
    nextBtnText: '下一步',
    doneBtnText: '完成',
    progressText: '跳过',
    steps: showGuide?.editorGuide ? props.stepsEditorGuide : props.stepsCityGuide,
    onCloseClick: () => {
      localStorage.setItem('showGuide', JSON.stringify({ addCityGuide: true, editorGuide: true }));
      window.cityGuideDriver.destroy();
    }
  });
  emit('startDriver');
  window.cityGuideDriver.drive();
};
</script>

<style lang="scss">
.beginner-dialog {
  border-radius: 5px;
  background: no-repeat url('@/assets/images/bg/guide_bg.png');
  .el-checkbox .el-checkbox__inner {
    border-color: #8b58e7 !important;
  }
  .el-dialog__header {
    margin-right: 0;
    padding: 20px 20px 0 20px;
    .el-dialog__title {
      font-size: 20px;
      color: hsla(0, 0%, 100%, 0.9019607843137255) !important;
      line-height: 40px;
    }
  }
  .el-dialog__body {
    padding: 0 20px 20px;
  }
  .steps {
    display: flex;
    width: 100%;
    margin-top: 2rem;
    justify-content: space-between;
    .step {
      width: 160px;
      height: 60px;
      padding: 40px 0;
      background: hsla(0, 0%, 100%, 0.04);
      text-align: center;
      .step-info {
        font-size: 12px;
        color: hsla(0, 0%, 100%, 0.9019607843137255);
        margin-top: 10px;
      }
    }
  }
  .footer {
    display: flex;
    justify-content: space-between;
    padding: 20px 0 0;
    .el-checkbox__input.is-checked + .el-checkbox__label {
      color: #642cff;
    }
    .el-button {
      width: 72px;
      height: 32px;
      border-radius: 4px;
      font-size: 12px;
      color: var(--ft-color-white);
      letter-spacing: 0.2px;
      cursor: pointer;
      border-color: transparent;
    }
    .skip {
      background: hsla(0, 0%, 100%, 0.08);
    }
  }
}
</style>
