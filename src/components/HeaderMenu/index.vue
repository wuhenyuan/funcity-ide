<!--
 * @Author: Su
 * @Date: 2021-11-17 19:29:46
 * @LastEditTime: 2022-12-08 14:56:12
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\components\HeaderMenu\index.vue
-->
<template>
  <div class="header-content flex">
    <div class="header-title text-left">
      <span class="title-CN YouSheBiaoTiHei fs-36 linear-text">可视化系统</span><br />
      <div class="title-EN fs-14 linear-text">Visualization Screen</div>
    </div>
    <div class="menu menu-content flex flex-align-center" v-if="headerConfig">
      <div
        :class="`menu-list ${item.index === activeMenu ? 'active' : ''}`"
        @click="handleClick(item)"
        v-for="item in headerConfig"
        :key="item.index"
      >
        <span :class="`iconfont linear-text fs-20 ${item.icon || ''}`"></span>
        {{ item.name }}
      </div>
    </div>
    <timer />
  </div>
  <headerLegend
    :class="[`parts-legend ${activePage}_legend`]"
    v-if="legendList && legendList.length"
    :data="legendList"
  ></headerLegend>
</template>

<script setup>
import { inject, nextTick, onMounted, ref, watch } from 'vue';
import headerConfig from '@/config/headerConfig';
import headerLegend from './HeaderLegend.vue';
import timer from './timer.vue';

const activePage = inject('activePage');
const activeMenu = ref('1');
const legendList = ref(null);

const handleClick = (res) => {
  activeMenu.value = res.index;
  activePage.value = res.page;
  legendList.value = res.legend || null;
  window.threemap.setMapVisible(res.mapShow);
};
onMounted(() => {
  nextTick(() => {
    // window.threemap.setMapVisible(headerConfig[Number(activeMenu.value) - 1].mapShow);
  });
});

watch(
  () => activePage.value,
  (n) => {
    const active = headerConfig.filter((item) => item.page === n)[0];
    activeMenu.value = active?.index;
  }
);
</script>
<style lang="scss" scoped>
.header-content {
  width: 100%;
  height: 98px;
  position: relative;
  z-index: 10;

  &:after {
    content: '';
    width: 100%;
    height: 98px;
    position: absolute;
    top: 0;
    left: 0;
    background-size: contain;
    -webkit-clip-path: inset(0% calc(100% - 841px) 0% 0%);
    z-index: -1;
  }
  &::before {
    content: '';
    // width: 100%;
    width: 100%;
    height: 79px;
    position: absolute;
    top: 0;
    right: 0px;
    background-size: 100% 100%;
    background-position: top right;
    z-index: -1;
  }
  .header-title {
    max-width: 837px;
    margin-left: 26px;
    line-height: 20px;
    padding-top: 15px;
    .title-CN {
      background: linear-gradient(0deg, #c3deef 20%, #fff 30%, #fff 53%, #7dc9ff 80%);
      filter: drop-shadow(-2px 1px 0px #000e4d);
    }
    .title-EN {
      width: fit-content;
      letter-spacing: 2px;
      background: linear-gradient(90deg, #f772ff 0%, #ffffff 47%, #8fffff 73%, #1fffff 100%);
    }
  }
  .menu {
    height: 63px;
    // position: absolute;
    // // left: 837px;
    // left: 970px;
    padding-left: 210px;
    &-list {
      min-width: 204px;
      height: 60px;
      line-height: 60px;
      font-family: YouSheBiaoTiHei;
      font-size: 24px;
      letter-spacing: 1px;
      color: #72edff;
      margin-right: 13px;
      text-align: left;
      margin-top: 16px;
      cursor: pointer;
      span {
        width: 54px;
        display: inline-block;
        text-align: center;
        background-image: linear-gradient(0deg, #f772ff 0%, #87bcff 50%, #1fffff 100%);
      }
      &:last-child {
        margin-right: 0;
      }
    }
    .active {
      color: #fff;
      span {
        background-image: linear-gradient(0deg, #fff 0%, #fff 100%);
      }
    }
  }
}
.parts-legend {
  position: absolute;
  left: 485px;
  bottom: 19px;
  min-width: 193px;
  min-height: 58px;
  width: fit-content;
  height: fit-content;
  background-color: rgba(0, 30, 69, 0.65);
  --border-radius: 15px;
  --border-width: 1px;
  appearance: none;
  border: 0;
  z-index: 2;
  &::after {
    --m-i: linear-gradient(#000, #000);
    --m-o: content-box, padding-box;
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    padding: var(--border-width);
    border-radius: var(--border-radius); //锥形渐变
    background-image: conic-gradient(
      rgba(51, 239, 236, 0.2),
      rgba(53, 222, 240, 0.1),
      rgba(56, 204, 245, 0.911),
      rgba(58, 188, 250, 0.5),
      rgba(58, 188, 250, 0),
      rgba(58, 188, 250, 1),
      rgba(58, 188, 250, 0.3)
    );
    -webkit-mask-image: var(--m-i), var(--m-i);
    mask-image: var(--m-i), var(--m-i);
    -webkit-mask-origin: var(--m-o);
    mask-origin: var(--m-o);
    -webkit-mask-clip: var(--m-o);
    mask-composite: exclude;
    -webkit-mask-composite: destination-out;
  }
}
</style>
