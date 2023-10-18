<template>
  <div
    :class="[`layer-list`, { 'layer-list-child': child }]"
    v-for="item in props.list"
    :key="item"
  >
    <el-checkbox @change="handleCheck(item)" v-model="item.visible" :checked="item.visible">
    </el-checkbox>
    <span class="layer-list-item">
      <i class="iconfont iconfont-shangjiantou" v-if="!child"></i>
      <i class="iconfont iconfont-picture fs-12" v-if="item.label === '背景'"></i>
      <span class="layer-list-label fs-12">{{ item.label }}</span>
    </span>

    <layer-list v-if="item.children" :child="true" :list="item.children"></layer-list>
  </div>
</template>

<script setup>
import { defineProps, reactive, watch } from 'vue';

const props = defineProps({
  list: {
    type: [Object, Array],
    default: () => []
  },
  child: {
    type: Boolean,
    default: false
  }
});
const state = reactive({
  list: props.list
});
const handleCheck = (params) => {
  if (params.children) {
    params.children.forEach((e) => {
      e.visible = params.visible;
    });
  }
};
watch(
  () => props.list,
  (n) => {
    console.log('%c [ list ]-46', 'font-size:13px; background:#f4d3da; color:#ffffff;', n);
    state.list = n;
  },
  {
    deep: true
  }
);
</script>

<style lang="scss" scoped>
.layer-list {
  text-align: left;
  color: #fff;
  .el-checkbox {
    width: 20px;
    height: 20px;
  }
  .layer-list-item {
    padding-left: 10px;
    box-sizing: border-box;
    i {
      margin-right: 5px;
    }
  }
  .layer-list-child {
    .layer-list-item {
      margin-left: 20px;
    }
  }
}
</style>
