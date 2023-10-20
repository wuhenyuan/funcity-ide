<template>
  <div
    :class="[`layer-list`, { 'layer-list-child': child, 'is-active': state.isActive === item.id }]"
    v-for="item in props.list"
    :key="item"
    @click="handleClickList(item)"
  >
    <el-checkbox @change="handleCheck(item)" v-model="item.visible" :checked="item.visible">
    </el-checkbox>
    <span class="layer-list-item">
      <i class="iconfont iconfont-shangjiantou" v-if="item.children"></i>
      <i class="iconfont iconfont-picture fs-12" v-if="item.label === '背景'"></i>
      <span class="layer-list-label fs-12">{{ item.label }}</span>
    </span>

    <layer-list v-if="item.children" :child="true" :list="item.children"></layer-list>
  </div>
</template>

<script setup>
import { defineProps, reactive, watch } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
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
  isActive: null,
  list: props.list
});
const handleCheck = (params) => {
  if (params.children) {
    params.children.forEach((e) => {
      e.visible = params.visible;
    });
  }
};
const handleClickList = (params) => {
  state.isActive = params.id === state.isActive ? '' : params.id;
  store.commit('updateActiveField', {
    fields: ['layerChecked'],
    values: [state.isActive ? params : '']
  });
};
watch(
  () => props.list,
  (n) => {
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
  cursor: pointer;
  &.is-active {
    background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
  }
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
