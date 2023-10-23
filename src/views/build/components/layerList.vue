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
    @node-click="handleClick"
    @check-change="handleChange"
  ></el-tree>
</template>

<script setup>
import { defineProps, ref, reactive, watch } from 'vue';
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
  return params
    .filter((item) => item.visible)
    .map((item) => {
      // if (item.content) {
      //   return getCheckAll(item.content);
      // }
      return item.id;
    });
};
const initTree = () => {
  state.allNodes = [];
  state.allNodes = getCheckAll(state.list);
};
const handleDrag = (nodes) => {
  return nodes.data.label !== '地面';
};
// 平级可拖动
const handleDrop = (nodes, dropNode, type) => {
  console.log(
    '%c [ nodes ]-75',
    'font-size:13px; background:#c38cbe; color:#ffd0ff;',
    nodes,
    dropNode,
    type
  );
};
// 监听选中
const handleChange = (e) => {
  e.visible = !e.visible;
};
// 监听点击
const handleClick = (e) => {
  state.isActive = e.id === state.isActive ? null : e.id;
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
