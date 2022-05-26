<template>
  <div class="parts-circleList" ref="circleListRef">
    <div class="title" @click="test">
      <span class="title-l">覆盖</span>
      <span class="title-r">未覆盖</span>
    </div>
    <div class="content">
      <div
        class="list-item"
        v-for="item in listData"
        :key="item.name"
        :style="{
          width: `calc(100% / ${item.mix || 2})`
        }"
      >
        <div class="subtitle">
          <p>{{ item.name }}</p>
          <p>{{ item.unit }}</p>
        </div>
        <div class="subcircle">
          <PartsCircle :chartData="item" ref="circleRef" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { defineComponent } from 'vue';
import PartsCircle from './PartsCircle.vue';

export default defineComponent({
  name: 'PartsCircleList',
  components: {
    PartsCircle
  },
  props: {
    listData: {
      type: Array,
      default: () => [
        { name: '幼儿园步行', unit: '5分钟覆盖率', value: '44.3', icon: 'kindergarten' },
        { name: '小学步行', unit: '10分钟覆盖率', value: '44.3', icon: 'primary-school' },
        { name: '中学步行', unit: '15分钟覆盖率', value: '44.3', icon: 'middle-school' },
        { name: '医院诊所步行', unit: '15分钟覆盖率', value: '44.3', icon: 'hospital' },
        { name: '文化设施步行', unit: '15分钟覆盖率', value: '44.3', mix: 3, icon: 'library' },
        { name: '运动场所步行', unit: '15分钟覆盖率', value: '44.3', mix: 3, icon: 'sport' },
        { name: '超市市场步行', unit: '15分钟覆盖率', value: '44.3', mix: 3, icon: 'supermarket' }
      ]
    }
  }
});
</script>
<style lang="scss" scoped>
.parts-circleList {
  height: 100%;
  font-family: 'AlibabaPuHuiTiR';
  overflow: hidden;
  .title {
    height: 50px;
    color: #d1d1d1;
    display: flex;
    justify-content: center;
    align-items: center;
    .title-l,
    .title-r {
      font-size: 24px;
      margin: 0 25px;
      position: relative;
      &::before {
        content: '';
        width: 25px;
        height: 25px;
        background-image: linear-gradient(to bottom, #4dadfe, #21f8fe);
        mask: radial-gradient(
          circle,
          rgba(0, 0, 0, 0) 40%,
          rgba(0, 0, 0, 1) 50%,
          rgba(0, 0, 0, 1) 50%,
          rgba(0, 0, 0, 0) 100%
        );
        -webkit-mask: radial-gradient(
          circle,
          rgba(0, 0, 0, 0) 40%,
          rgba(0, 0, 0, 1) 50%,
          rgba(0, 0, 0, 0) 100%,
          rgba(0, 0, 0, 1) 100%
        );
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: -30px;
        transform: translate(0, -50%);
      }
    }
    .title-r::before {
      background-image: linear-gradient(to bottom, #064377, #064377);
    }
  }
  .content {
    height: calc(100% - 50px);
    .list-item {
      width: calc(100% / 2);
      float: left;
      display: flex;
      flex-direction: column-reverse;
      justify-content: center;
      align-items: center;
      padding-bottom: 35px;
      border-bottom: 1px dashed #0060b1;
    }
    .subtitle {
      font-size: 24px;
      color: #3ce9ff;
      & > p {
        margin: 0;
      }
    }
    .subcircle {
      width: 225px;
      height: 225px;
    }
  }
}
</style>
