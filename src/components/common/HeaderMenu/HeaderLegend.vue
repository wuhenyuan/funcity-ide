<!--
 * @Author: Su
 * @Date: 2022-11-21 11:11:05
 * @LastEditTime: 2023-09-26 14:24:58
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description:
 * @FilePath: \maonanwater\src\components\HeaderMenu\HeaderLegend.vue
-->
<template>
  <div class="legendList">
    <div class="list flex flex-align-center" v-for="item in legendList" :key="item">
      <div class="legend-icon">
        <span class="radiusLine" v-if="item.type === 'radiusLine'"></span>
        <img :src="getSrc(item.icon)" class="img" v-else-if="item.type === 'img'" />
        <span :class="`legend-icon iconfont fs-22 linear-text ${item.icon}`" v-else></span>
      </div>
      <div class="list-name">{{ item.name }}</div>
      <div class="list-value">{{ item.value }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed, defineProps } from 'vue';
import { getSrc } from '@/components/common/index';

const props = defineProps({ data: { type: Array, default: () => [] } });
const legendList = computed(() => {
  return props.data;
});
</script>

<style lang="scss" scoped>
.legendList {
  // padding: 20px 15px 18px 0px;
  padding-top: 20px;
  padding-right: 15px;
  border-radius: 15px;
  .list {
    margin-bottom: 18px;
  }
  .legend-icon {
    width: 50px;
    box-sizing: border-box;
    .iconfont {
      background-image: linear-gradient(0deg, #1d9dff 0%, #1ed0ff 50%, #1fffff 100%);
    }
    .radiusLine {
      width: 19px;
      height: 9px;
      display: inline-block;
      background-color: #00fbff;
      border-radius: 4px;
    }
    .img {
      object-fit: contain;
    }
  }

  .list-name {
    font-family: AlibabaPuHuiTiR;
    font-size: 16px;
    min-width: 120px;
    text-align: left;
  }
  .list-value {
    font-family: AlibabaPuHuiTiB;
    font-size: 18px;
    letter-spacing: 1px;
    color: #3bf4ff;
  }
}
</style>
