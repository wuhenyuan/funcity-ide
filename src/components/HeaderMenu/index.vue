<!--
 * @Author: Su
 * @Date: 2021-11-17 19:29:46
 * @LastEditTime: 2021-12-15 11:17:57
 * @LastEditors: su
 * @Description:
 * @FilePath: \vite_mars3d_template\src\components\HeaderMenu\index.vue
-->
<template>
  <div class="header-title">
    <img class="title-name" :src="headerBg" alt="" />
    <!-- <video class="title-name" :src="headerBg" loop autoplay muted></video> -->
    <HeaderMenu class="title-menu" />
    <weather></weather>
    <div
      :class="[`parts-legend ${className}_legend`]"
      style="position: fixed; bottom: 0.4rem; right: 9.6rem; display: flex; align-items: end"
      v-show="legendList && legendList.length"
    >
      <PartsLegend v-for="item in legendList" :key="item.name" :legendList="item.value" />
    </div>
    <PartsStep
      ref="stepRef"
      v-if="visibleStep"
      @getPage="handlePage"
      :recent="3"
      :customRecent="['2000', '2010', '2020']"
      :size="3"
      :interval="3500"
      :loop="true"
      :autoPlay="true"
      style="
        width: 12.5rem;
        position: absolute;
        bottom: 0.25rem;
        left: 50%;
        transform: translate(-50%, 0);
      "
    />
  </div>
</template>
<script>
import { defineComponent, ref, watch } from 'vue';
import { useStore } from 'vuex';
import { cloneDeep } from 'lodash';
import HeaderMenu from './HeaderMenu.vue';
import weather from './weather.vue';
import headerBg from '../../assets/images/menu/title-bg.png';
import PartsLegend from '../Parts/PartsLegend.vue';
import LegendConfig from '@/config/legendConfig';

export default defineComponent({
  name: 'HeaderTitle',
  components: {
    HeaderMenu,
    weather,
    PartsLegend
  },
  setup() {
    const store = useStore();
    const stepRef = ref(null);
    const visibleStep = ref(false);
    const legendList = ref([]);
    const className = ref(null);
    const handlePage = (params) => {
      const stepInfo = Object.assign(params, {
        menuIndex: store.state.active.menuInfo.index || ''
      });
      store.commit('updateActiveField', { fields: ['step'], values: [cloneDeep(stepInfo)] });
    };

    watch(
      [() => store.state.active.menu, () => store.state.active.menuInfo],
      (curVal, prevVal) => {
        visibleStep.value = false;
        if (curVal[1].hasStep && curVal[0] === prevVal[0]) {
          visibleStep.value = true;
        }
      },
      { deep: true }
    );

    watch(
      () => visibleStep.value,
      (flag) => {
        if (!flag) store.commit('updateActiveField', { fields: ['step'], values: [{}] });
      },
      { deep: true }
    );

    watch(
      [
        () => store.state.active.menu,
        () => store.state.active.menuInfo,
        () => store.state.active.legend
      ],
      (curVal, prevVal) => {
        legendList.value = [];
        const menu = curVal[0];
        const menuInfo = curVal[1];
        const legend = curVal[2];
        className.value = menuInfo.value || null;
        if (menuInfo.page && menu === prevVal[0]) {
          let currentLegend = menuInfo.inherit
            ? LegendConfig[`${menuInfo.inherit}`]
            : LegendConfig[menuInfo.page];
          if (currentLegend)
            currentLegend = [
              {
                name: menuInfo.name,
                value: currentLegend
              }
            ];
          // 图例单独处理
          if (legend.length) {
            const acLegend = {
              name: menuInfo.name,
              value: []
            };
            legend.forEach((element) => {
              if (element.value && LegendConfig[element.value]) {
                // acLegend.value.push(LegendConfig[element.value])
                acLegend.value = acLegend.value.concat(LegendConfig[element.value]);
              }
            });
            if (acLegend.value && acLegend.value.length) currentLegend = [acLegend];
          }
          // 子级事件subIndex
          if (menuInfo.isExtend && menuInfo.subIndex && menuInfo.subIndex.length) {
            currentLegend = [
              {
                name: menuInfo.name,
                value: LegendConfig[menuInfo.page][menuInfo.index]
              }
            ];
          }
          if (currentLegend && currentLegend.length) legendList.value = currentLegend;
        }
      },
      { deep: true }
    );

    return {
      headerBg,
      stepRef,
      visibleStep,
      legendList,
      handlePage,
      className
    };
  }
});
</script>
<style lang="scss" scoped>
.header-title {
  height: 1.5rem;
  display: flex;
  .title-name {
    height: 1.5rem;
  }
  .title-menu {
    position: absolute;
    top: 0.05rem;
    left: 8.7rem;
  }
}
</style>
