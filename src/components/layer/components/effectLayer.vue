<!--
 * @Author: hebaodan
 * @Date: 2024-09-12 16:53:13
 * @LastEditTime: 2024-09-13 17:49:18
 * @LastEditors: hebaodan
 * @Description: BIM图层
 * @FilePath: \funcity-ide\src\components\layer\components\BimLayer.vue
-->
<template>
  <div class="content-card">
    <div class="img-list flex flex-wrap">
      <ft-image
        v-for="item in state.effectData"
        :key="item"
        :class="[`img-item`, { active: state.chooseImg.id === item.id }]"
        :full-info="item"
        :is-add-dialog="true"
        :choose-i-d="state.chooseImg.id"
        :static-url="item.url"
        :data="item"
        :resource-type="state.activeHeader"
        :name="item.name || item.label"
        :file-name="item.label"
        @click="handleChoose(item)"
        @dblclick="handleSetEffect(item)"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, defineProps, watch } from 'vue';
import { useStore } from 'vuex';
import DataGenerator from '@/funcity/utils/DataGenerator';

const store = useStore();
const props = defineProps({
  effectList: Array
});
const state = reactive({
  chooseImg: '',
  activeHeader: 0,
  effectData: []
});
const handleChoose = (res) => {
  state.chooseImg = res;
};
// 添加进场景
const handleSetEffect = (item) => {
  let data;
  switch (item.value) {
    case 'Rain':
      data = DataGenerator.generateRainDefault();
      break;
    case 'Snow':
      data = DataGenerator.generateSnowDefault();
      break;
    case 'risingParticles':
      data = DataGenerator.generateRiseNodeDefault();
      break;
    case 'risingLine':
      data = DataGenerator.generateFlyLineDefault();
      break;
    case 'spaceEffects':
      data = DataGenerator.generateSpaceEffectsDefault();
      break;
    case 'particleEmitter':
      data = DataGenerator.generateParticleEmitterDefault();
      break;
    default:
      break;
  }
  store.commit('updateActiveField', {
    fields: ['layerInfo'],
    values: [{ name: item.label, data }]
  });
};
watch(
  () => props.effectList,
  () => {
    state.effectData = props.effectList;
  },
  { immediate: true, deep: true }
);
onMounted(() => {});
</script>

<style lang="scss" scoped>
@use '../scss/index.scss';
.content-card {
  height: calc(100% - 30px);
  overflow: auto;
  padding: 20px;
  box-sizing: border-box;
  .img-list {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    .card-info {
      height: 30px;
    }
  }
  .img-item {
    // width: 160px;
    // height: 98px;
    width: 178px;
    height: 157px;
    margin: 7px 8px;
    cursor: pointer;
    box-sizing: border-box;
    position: relative;
    border-radius: 6px;
    overflow: hidden;
    &.active {
      border: 1px solid #642cff;
    }
    &:nth-child(4n) {
      margin-right: 0;
    }
    // 第1个或者5的倍数
    &:nth-child(1),
    &:nth-child(4n + 1) {
      margin-left: 0;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
}
</style>
