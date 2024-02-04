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
import { defineProps, ref, reactive, watch, defineEmits } from 'vue';
import { useStore } from 'vuex';
import { getAllCityLayersEdit, getLayersSort } from '@/api/build';
import { ElMessage } from 'element-plus';
import { cloneDeep } from 'lodash';

const store = useStore();
const emits = defineEmits(['change']);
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
    children: 'layers',
    label: 'name',
    id: 'id'
  },
  isActive: null,
  activeNode: null,
  isMouseId: null,
  list: [],
  allNodes: []
});
// 获取dataType
const getDataType = (node) => {
  let dataType = null;
  if (node.level === 1) dataType = node.data.dataType;
  else if (node.level === 2) {
    dataType = node.parent.data.dataType;
  } else if (node.level === 3) {
    dataType = node.parent.parent.data.dataType;
  }
  store.commit('updateActiveField', {
    fields: ['dataType'],
    values: [dataType]
  });
};
// 监听点击
const handleClick = (e, node) => {
  state.isActive = e.id !== state.isActive && e?.id ? e.id : null;
  state.activeNode = state.isActive ? e : '';
  if (state.activeNode.rightSideOptions && typeof state.activeNode.rightSideOptions === 'string') {
    state.activeNode.rightSideOptions = JSON.parse(state.activeNode.rightSideOptions);
  }
  getDataType(node);
  store.commit('updateActiveField', {
    fields: ['layerActive'],
    values: [cloneDeep(state.activeNode)]
  });
};
// 点击定位
const handlePosition = (params) => {
  // eslint-disable-next-line no-unused-expressions
  params && window.funcity.layerHandler.fitExtentToLayer(params);
};
// 后台数据对接，控制图层显隐
const setLayersEdit = (params, isModule = false) => {
  console.log('%c [ params ]-82', 'font-size:13px; background:#721873; color:#b65cb7;', params);
  let result = {};
  // 如果是根节点
  if (isModule) {
    result = {
      moduleId: localStorage.getItem('sceneId'),
      enable: params.enable,
      dataType: params.dataType
    };
  } else {
    result = {
      id: params.id,
      historyName: `${params.enable ? '显示' : '隐藏'}${params.name}图层`,
      type: 'layers',
      moduleId: localStorage.getItem('sceneId'),
      config: JSON.stringify(params),
      activeStatus: true,
      dataType: store.state.active.dataType,
      enable: params.enable
    };
  }
  // 更新后台数据
  getAllCityLayersEdit(result);
  window.funcity.layerHandler.toggleLayer(params, params.enable);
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
  getDataType(e);
  const enable = !e.data.enable;
  e.data.enable = enable;

  if (e.data.layers) {
    setLayersEdit(e.data, e.level === 1);
    e.data.layers = e.data.layers.map((item) => {
      let params = { ...item, enable: e.data.enable };
      if (item.layers) {
        params = {
          ...item,
          enable: e.data.enable,
          layers: item.layers.map((subItem) => {
            const subData = { ...subItem, enable: e.data.enable };
            setLayersEdit(subData);
            return subData;
          })
        };
      }
      setLayersEdit(params);
      return params;
    });
  } else {
    setLayersEdit(e.data);
  }
  emits('change', state.list);

  console.log(
    '%c [ state.list ]-148',
    'font-size:13px; background:#886dcc; color:#ccb1ff;',
    state.list
  );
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
  // let dataType = null;
  // if (node.level === 1) dataType = node.data.dataType;
  // else if (node.level === 2) {
  //   dataType = node.parent.data.dataType;
  // } else if (node.level === 3) {
  //   dataType = node.parent.parent.data.dataType;
  // }
  // const params = { ...data, dataType };
  const nodeIcon = getNodeIcon(data.type, data.dataType);
  let nodeTree = null;
  // 区分父子节点
  if (!data.id && data?.layers) {
    // const visible = data.layers.length;
    const visible = true;
    nodeTree = h(
      'div',
      {
        style: `width:100%;display:${visible ? 'flex' : 'none !important'}`,
        class: 'custom-tree-node flex flex-justify-between'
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
          class: `node-icon node-wenjianjia iconfont iconfont-wenjianjia`
        }),
        h('span', null, node.label)
      )
    );
  } else {
    nodeTree = h(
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
  }
  return nodeTree;
};

const handleDrag = (nodes) => {
  return nodes.data.label !== '地面' && nodes.data.level !== 1;
};
// 同级可拖动
const handleDrop = (nodes, dropNode, type) => {
  if (nodes.level === dropNode.level && nodes.data?.level !== 1) {
    return type === 'prev' || type === 'next';
  }
  // 不同级进行处理
  return false;
};
const layersSort = (params) => {
  console.log('%c [ params ]-206', 'font-size:13px; background:#8823ec; color:#cc67ff;', params);
  const listIdSort = state.list.map((item, index) => {
    return { id: item.id, sortNo: index };
  });
  getLayersSort(listIdSort).then((res) => {
    if (res.data.code !== 200) ElMessage.error('排序失败');
  });
};
// 拖拽结束
const handleNodeDrop = (params) => {
  if (params.data.level === 1) return;
  store.commit('updateActiveField', {
    fields: ['layerActive'],
    values: ['']
  });
  layersSort(params);
};
const getListIds = (params) => {
  return params.map((item) => {
    return item.layers
      ? item.layers.map((subItem) => {
          const layer =
            typeof subItem === 'string' ? JSON.parse(subItem) : subItem.layers || subItem;
          return layer?.id;
        })
      : [];
  });
};
watch(
  () => props.list,
  (n) => {
    if (n.length === 0 || !n) return;
    state.treeVisible = false;
    const data = cloneDeep(n);
    setTimeout(() => {
      state.list = data.map((item) => {
        return {
          ...item,
          layers: item.layers
            ? item.layers.map((subItem) => {
                return typeof subItem === 'string' ? JSON.parse(subItem) : subItem;
              })
            : []
        };
      });
      state.treeVisible = true;
      localStorage.setItem('treeListIds', getListIds(state.list));
      // layersSort();
    }, 10);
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
// 更新树
watch(
  () => store.state.active.treeUpdate,
  (n) => {
    treeRef.value.updateKeyChildren(n.id, n);

    console.log(
      '%c [ n 更新树 ]-287',
      'font-size:13px; background:#0f7143; color:#53b587;',
      n,
      treeRef.value.getNode(n.id)
    );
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
:deep(.node-wenjianjia) {
  font-size: 14px;
}
</style>
