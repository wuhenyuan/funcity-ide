<template>
  <el-tree
    ref="treeRef"
    show-checkbox
    node-key="id"
    highlight-current
    :data="state.list"
    :default-expand-all="true"
    :default-checked-keys="state.allNodes"
    :allow-drag="handleDrag"
    :allow-drop="handleDrop"
    :check-on-click-node="false"
    :props="state.defaultProps"
    :draggable="true"
    :check-strictly="true"
    @node-click="handleClick"
    @check-change="handleChange"
  ></el-tree>
  <!-- @node-drop="handleNodeDrop" -->
</template>

<script setup>
import { defineProps, ref, reactive, watch } from 'vue';
import { useStore } from 'vuex';
import Base from '../../../funcity/core/LayerManager/models/Base';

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
const treeRef = ref(null);
const state = reactive({
  defaultProps: {
    children: 'content',
    label: 'label'
  },
  isActive: null,
  list: [],
  allNodes: []
});
const getCheckAll = (params) => {
  const data = params;
  const ids = [];
  if (data) {
    data.forEach((item) => {
      if (item.visible) ids.push(item.id);
      if (item.content) {
        const cache = getCheckAll(item.content);
        ids.push(...cache);
      }
    });
  }
  return ids;
};
const initTree = () => {
  state.allNodes = [];
  state.allNodes = getCheckAll(state.list);
};
const handleDrag = (nodes) => {
  return nodes.data.label !== '地面';
};
// 同级可拖动
const handleDrop = (nodes, dropNode, type) => {
  if (nodes.level === dropNode.level) {
    return type === 'prev' || type === 'next';
  }
  // 不同级进行处理
  return false;
};
// 监听拖拽完成
// const handleNodeDrop = () => {
//   console.log('%c [  ]-72', 'font-size:13px; background:#5454c1; color:#9898ff;', state.list);
// };
// 监听选中
const handleChange = (e) => {
  e.visible = !e.visible;
};
// 监听点击
const handleClick = (e) => {
  state.isActive = e.id === state.isActive || e instanceof Base ? e.id : null;
  treeRef.value.setCurrentKey(state.isActive);
  store.commit('updateActiveField', {
    fields: ['layerChecked'],
    values: [state.isActive ? e : '']
  });
};
watch(
  () => props.list,
  (n) => {
    state.list = n;
    initTree();
  },
  {
    immediate: true,
    deep: true
  }
);
</script>

<style lang="scss" scoped>
.layer-list {
  text-align: left;
  color: #fff;
  cursor: pointer;
  .is-active {
    background: linear-gradient(180deg, rgba(138, 88, 231, 0.3) 0%, rgba(100, 44, 255, 0.3) 100%);
  }
  .el-checkbox {
    width: 20px;
    height: 20px;
  }
  .layer-list-label-content {
    padding-left: 10px;
    box-sizing: border-box;
    box-sizing: border-box;
    width: calc(100% - 20px);
    margin-bottom: 5px;
    height: 24px;
    line-height: 24px;
    justify-content: space-between;
    display: inline-block;
    position: relative;
    i {
      margin-right: 5px;
    }
    .color-block {
      width: 10px;
      height: 10px;
      display: inline-block;
      position: absolute;
      right: 0;
      top: 8px;
      background: #8a8a8a;
    }
  }
  .layer-list-child {
    .layer-list-label-content {
      padding-left: 24px;
      // width: calc(100% - 40px);
    }
  }
}
</style>
