<template>
  <el-tree
    v-if="state.treeVisible"
    ref="treeRef"
    node-key="id"
    :highlight-current="true"
    :current-node-key="state.isActive"
    :data="state.list"
    :default-expand-all="true"
    :allow-drag="handleDrag"
    :allow-drop="handleDrop"
    :props="state.defaultProps"
    :draggable="true"
    :render-content="renderContent"
    @node-drop="handleNodeDrop"
    @node-click="handleClick"
  ></el-tree>
</template>

<script setup>
import { defineProps, ref, reactive, watch, onMounted, nextTick } from 'vue';
import { useStore } from 'vuex';
import { getAllCityLayersEdit, getLayersSort } from '@/api/build';
import { ElMessage } from 'element-plus';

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
  treeVisible: false,
  defaultProps: {
    children: 'child',
    label: 'name'
  },
  isActive: null,
  activeNode: null,
  isMouseId: null,
  list: [],
  allNodes: []
});
// 监听点击
const handleClick = (e) => {
  state.isActive = e.id !== state.isActive ? e.id : null;
  state.activeNode = state.isActive ? e : '';
  treeRef.value.setCurrentKey(state.isActive);

  store.commit('updateActiveField', {
    fields: ['layerActive'],
    values: [state.activeNode]
  });
};
// 点击定位
const handlePosition = (params) => {
  // eslint-disable-next-line no-unused-expressions
  params && window.funcity.layerHandler.fitExtentToLayer(params);
};

const handleMove = (params, status) => {
  const e = window.event;
  e.stopPropagation();
  state.isMouseId = status === 'over' ? params.id : null;
};
// 控制显隐
const handleVisible = (e) => {
  // 禁止事件穿透
  const { event } = window;
  event.stopPropagation();
  e.data.enable = !e.data.enable;
  // 更新后台数据
  getAllCityLayersEdit({
    id: e.data.id,
    historyName: `${e.data.enable ? '显示' : '隐藏'}${e.data.name}图层`,
    type: 'layers',
    moduleId: localStorage.getItem('sceneId'),
    config: JSON.stringify(e.data),
    activeStatus: true
  });
  window.funcity.layerHandler.toggleLayer(e.data, e.data.enable);
};
const getNodeIcon = (type, dataType) => {
  let params = null;
  if (type === 'TileLayer') {
    params = 'iconfont-exportPic';
  } else if (type === 'geojson') {
    switch (dataType) {
      case 'polygon':
        params = 'iconfont-24gl-square';
        break;
      case 'line':
        params = 'iconfont-straight';
        break;
      case 'point':
        params = 'iconfont-dingwei';
        break;
      default:
        break;
    }
  }
  return params;
};
const renderContent = (h, { node, data }) => {
  const nodeIcon = getNodeIcon(data.type, data.dataType);
  return h(
    'div',
    {
      style: 'width:100%',
      class: 'custom-tree-node flex flex-justify-between',
      onmouseover: () => handleMove(data, 'over'),
      onmouseout: () => handleMove(data, 'out')
    },
    h(
      'div',
      { class: 'node-info' },
      h('span', {
        style: 'padding-right:10px',
        class: `iconfont ${node.data.enable ? 'iconfont-yanjing' : 'iconfont-biyanjing'}`,
        onClick: () => handleVisible(node)
      }),
      h('span', {
        class: `node-icon iconfont ${nodeIcon}`
      }),
      h('span', null, node.label)
    ),

    h(
      'span',
      null,
      h('i', {
        style: `display:${state.isMouseId === data.id && node.isLeaf ? 'inline-block' : 'none'}`,
        class: 'icon-item iconfont iconfont-position fs-14',
        onClick: () => handlePosition(data)
      })
      // h('i', {
      //   style: `display:${state.isMouseId === data.id ? 'inline-block' : 'none'}`,
      //   class: 'icon-item iconfont iconfont-gengduo fs-14',
      //   onClick: () => handleShowMenu(data)
      // })
    )
  );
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
const layersSort = () => {
  const listIdSort = state.list.map((item, index) => {
    return { id: item.id, sortNo: index };
  });
  getLayersSort(listIdSort).then((res) => {
    if (res.data.code !== 200) ElMessage.error('排序失败');
  });
};
// 拖拽结束
const handleNodeDrop = () => {
  store.commit('updateActiveField', {
    fields: ['layerActive'],
    values: ['']
  });
  layersSort();
};

watch(
  () => props.list,
  (n) => {
    if (n.length === 0 || !n) return;
    // 保存当前树的id顺序
    const ids = state.list.map((item) => item.id);
    // 对底图进行单独判断是否唯一底图
    const isBase = n.filter(
      (item) => item.type === 'TileLayer' && item.rightSideOptions.isBaseLayer
    );
    store.commit('updateActiveField', {
      fields: ['isBaseLayer'],
      values: [isBase[0] || null]
    });
    // 如果两次数据位置一致 不进行重新赋值
    if (String(ids) !== localStorage.getItem('treeListIds')) {
      state.treeVisible = false;
      setTimeout(() => {
        state.list = n;
        state.treeVisible = true;
        localStorage.setItem(
          'treeListIds',
          state.list.map((item) => item.id)
        );
        layersSort();
      }, 10);
    }
  },
  {
    immediate: true,
    deep: true
  }
);

watch(
  () => store.state.active.layerRemove,
  (n) => {
    if (n && n.id) treeRef.value.remove(n);
  }
);
onMounted(() => {
  nextTick(() => {
    console.log('%c [  ]-193', 'font-size:13px; background:#74aac8; color:#b8eeff;', treeRef.value);
  });
});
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
    }
  }
}
:deep(.icon-item) {
  padding-right: 10px;
}
:deep(.node-icon) {
  font-size: 10px;
  margin-right: 6px;
}
</style>
