<template>
  <el-tree
    v-if="state.treeVisible"
    ref="treeRef"
    node-key="id"
    :highlight-current="true"
    :current-node-key="state.isActive"
    :data="state.list"
    :default-expand-all="true"
    :expand-on-click-node="false"
    :allow-drag="handleDrag"
    :allow-drop="handleDrop"
    :props="state.defaultProps"
    :draggable="false"
    @node-drop="handleNodeDrop"
    @node-click="handleClick"
  >
    <template #default="{ node, data }">
      <div
        style="width: 100%"
        class="custom-tree-node flex flex-justify-between"
        @mouseover="handleMove(data, 'over')"
        @mouseout="handleMove(data, 'out')"
        @contextmenu.prevent="handleContentMenu($event, node, data)"
      >
        <div class="node-info flex flex-center">
          <span
            style="padding-right: 10px"
            v-if="userTree.includes('显隐')"
            :class="`iconfont ${node.data.enable ? 'iconfont-yanjing' : 'iconfont-biyanjing'}`"
            @click.stop="handleVisible(node)"
          />
          <span :class="`node-icon iconfont ${layers.getNodeIcon(data)}`"></span>
          <!-- 名称修改 -->
          <ft-input
            v-if="state.editableNode && state.editableNode.id === data.id"
            class="node-label text-overflow"
            v-model="state.editableNode.name"
            @change="handleChangeLabel(state.editableNode)"
            @blur="state.editableNode = null"
          />
          <span
            class="node-label text-overflow"
            :id="node.data.id"
            v-else
            @dblclick="handleEditable(data, node)"
          >
            {{ node.label }}
          </span>
        </div>
        <span v-if="node.level === 1 && data.name === 'fun城市'">
          <span @click.stop="emits('toPay')" class="icon-item iconfont iconfont-gouwuche fs-14" />
        </span>
        <span
          v-show="
            state.isMouseId !== data.id && node.level === 2 && node.parent.data.name === 'fun城市'
          "
        >
          <el-tag class="paidTag unpaid" type="danger" v-if="!node.data.purchase">未支付</el-tag>
        </span>
        <span v-show="state.isMouseId === data.id && node.level !== 1 && userTree.includes('定位')">
          <span
            @click.stop="handlePosition(data, node)"
            class="icon-item iconfont iconfont-position fs-14"
          />
        </span>
      </div>
    </template>
  </el-tree>
  <contentMenu
    v-if="state.showContentMenu"
    :dataTool="state.dataTool"
    :position="state.contentMenuPosition"
    @click="handleClickMenu"
  />
</template>

<script setup>
import {
  defineProps,
  ref,
  reactive,
  watch,
  nextTick,
  onMounted,
  defineEmits,
  onBeforeUnmount
} from 'vue';
import { useStore } from 'vuex';
import { getAllCityLayersEdit, getLayersSort } from '@/api/build';
import { formatDate } from '@/utils/util';
import { ElMessage } from 'element-plus';
import { cloneDeep, omit } from 'lodash';
import contentMenu from './contentMenu.vue';

const store = useStore();
const emits = defineEmits(['toPay']);
const props = defineProps({
  list: {
    type: [Object, Array],
    default: () => []
  },
  child: {
    type: Boolean,
    default: false
  },
  userTree: {
    type: Array,
    default: () => []
  }
});
const treeRef = ref(null);

const state = reactive({
  dataTool: [
    { id: 0, label: '置顶', icon: 'iconfont-zhiding', disabled: false },
    { id: 1, label: '置底', icon: 'iconfont-zhidi', disabled: false },
    { id: 2, label: '复制', icon: 'iconfont-copy', disabled: true },
    { id: 3, label: '删除图层', icon: 'iconfont-shanchu', disabled: false }
  ],
  showContentMenu: false,
  contentMenuPosition: { layerX: 0, layerY: 0 },
  activeState: null,
  treeVisible: false,
  defaultProps: {
    children: 'layers',
    label: 'name',
    id: 'id'
  },
  isActive: null,
  activeNode: null,
  isMouseId: null,
  editableNode: null,
  list: [],
  allNodes: [],
  // 当前是否是场景状态
  isSceneState: false,
  activeName: ''
});

const layers = {
  // 初始化数据
  initData: async (res) => {
    try {
      state.treeVisible = true;
      layers.updateActiveField('layerActive', '');
      state.list = layers.initTreeData(res);
    } catch (error) {
      console.error('初始化数据时出错:', error);
      ElMessage.error('初始化数据失败，请重试。');
    }
  },
  // 初始化数据使tree可用
  initTreeData: (res, i) => {
    return res.map((item, index) => {
      const list = item.layers
        ? item.layers
            .filter((key) => {
              if (key.layers) return key;
              return key.fileName !== '区划' && key.name !== '区划';
            })
            .map((subItem) => {
              return typeof subItem === 'string' ? JSON.parse(subItem) : subItem;
            })
        : [];
      const newIndex = i >= 0 ? `${i}-${index}` : index;
      const result = { ...item, index: newIndex, id: item.id || (list ? newIndex : index) };
      if (item.layers) {
        result.layers = layers.initTreeData(list, index);
      }
      return result;
    });
  },
  // 更新store
  updateActiveField: (name, res) => {
    store.commit('updateActiveField', {
      fields: [name],
      values: [res]
    });
  },
  clearLayerActive: () => {
    state.isActive = '';
    layers.updateActiveField('layerActive', '');
    if (treeRef.value) treeRef.value.setCurrentKey(null);
  },
  updateLayers: (res) => {
    state.activeState = res;
    treeRef.value.setCurrentKey(null);
    layers.clearLayerActive();
  },
  sortLayers: () => {
    return state.list.map((item, index) => {
      return {
        id: item.id,
        sortNo: index,
        stateId: store.state.active.updateActiveState.tableId || 0
      };
    });
  },
  // 获取dataType
  getDataType: (node) => {
    let dataType = null;
    if (node.level === 1) dataType = node.data.dataType;
    else if (node.level === 2) {
      dataType = node.parent.data.dataType;
    } else if (node.level === 3) {
      dataType = node.parent.parent.data.dataType;
    }
    layers.updateActiveField('dataType', dataType);
  },
  // 后台数据对接，控制图层显隐
  setLayersEdit: (params, isModule = false, historyName) => {
    let result = {};
    const { sceneId } = store.state.active;
    // 如果是根节点/// 底图、fun城市、我的数据为根节点
    if (isModule) {
      result = {
        moduleId: sceneId,
        enable: params.enable,
        dataType: params.dataType
      };
    } else {
      result = {
        id: params.id,
        historyName: historyName || `${params.enable ? '显示' : '隐藏'}${params.name}图层`,
        moduleId: sceneId,
        config: JSON.stringify({ ...params, updatedTime: formatDate() }),
        activeStatus: true,
        dataType: store.state.active.dataType,
        enable: params.enable
      };
      // 如果当前是父节点-只可修改name属性
      if (params.layers) result = { ...omit(result, ['config', 'layers']), name: params.name };
    }
    // 更新后台数据
    getAllCityLayersEdit(
      { ...result, stateId: store.state.active.updateActiveState.tableId || 0 },
      false
    );
    window.fteEditor.communication('toggleLayer', params);
  },
  mapLayers: (e) => {
    return e.data.layers.map((item) => {
      let params = { ...item, enable: e.data.enable };
      if (item.layers) {
        params = {
          ...item,
          enable: e.data.enable,
          layers: item.layers.map((subItem) => {
            const subData = { ...subItem, enable: e.data.enable };
            if (e.data.enable !== subItem.enable) layers.setLayersEdit(subData);
            return subData;
          })
        };
      }
      if (e.data.enable !== item.enable) layers.setLayersEdit(params);
      return params;
    });
  },
  setParentLayersEdit: (e, enable) => {
    if (!e || !e.data || !e.data.layers) return;
    const child = e.data.layers;
    const isChange = child.filter((item) => item.enable !== enable);
    // 如果子节点全部改变 则改变父节点
    if (isChange.length === 0) {
      e.data.enable = enable;
      layers.setLayersEdit(e.data, e.level === 1);
      if (e.parent) {
        layers.setParentLayersEdit(e.parent, enable);
      }
    }
    // 如果父节点为false 子节点全为true 则改变父节点
    if (!e.data.enable && enable) {
      e.data.enable = true;
      layers.setLayersEdit(e.data, e.level === 1);
    }
  },
  getNodeIcon: (res) => {
    const { type, dataType } = res;
    let params = null;
    // 模型类型
    const modelType = ['ModelLayer', 'GaussianSplatsLayer', 'BimLayer'];
    // 特效类型
    const effectType = ['spaceEffects', 'Weather'];
    // 底图
    if (type === 'TileLayer') {
      params = 'iconfont-exportPic';
    } else if (type === 'geojson') {
      switch (dataType) {
        case 'polygon':
          params = 'iconfont-miantuceng';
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
    } else if (type === 'pointcloudlayer') {
      params = 'iconfont-a-Group480975531';
    } else if (modelType.includes(type)) {
      params = 'iconfont-model';
    } else if (effectType.includes(type)) {
      params = 'iconfont-xiaoguo';
    } else if (res.layers) {
      params = 'iconfont-folder-close';
    }
    return params;
  }
};

// 监听点击
const handleClick = (e, node) => {
  if (state.showContentMenu) state.showContentMenu = false;
  // 当前为新建点线面图层
  if (store.state.active.isDraw) {
    state.isActive = null;
    treeRef.value.setCurrentKey(null);
    return;
  }
  if (state.editableNode && state.editableNode.id === e.id) return;
  state.editableNode = null;
  state.isMouseId = e.data ? e.data.id : e.id;
  // eventEmit('layerClick', e);
  // 点击父节点右侧属性面板切换
  if (e.layers && e.code === 0) {
    layers.updateActiveField('layerActive', '');
    layers.updateActiveField('isArea', {
      area: true,
      data: cloneDeep(state.activeNode),
      time: new Date().getTime()
    });

    return;
  }
  state.isActive = e.id !== state.isActive && e?.id ? e.id : null;
  state.activeNode = state.isActive ? e : '';
  if (state.activeNode.rightSideOptions && typeof state.activeNode.rightSideOptions === 'string') {
    state.activeNode.rightSideOptions = JSON.parse(state.activeNode.rightSideOptions);
  }
  layers.getDataType(node);
  layers.updateActiveField('layerActive', state.activeNode);
  layers.updateActiveField('isArea', { area: false, time: new Date().getTime() });
};
// 点击定位
const handlePosition = (params, node) => {
  // eslint-disable-next-line no-unused-expressions
  if (params) {
    window.fteEditor.communication('setExtentToLayer', params, () => {}, params.id);
  }
  if (state.isMouseId === params.id) return;
  handleClick(params, node);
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
  layers.getDataType(e);
  const enable = !e.data.enable;
  e.data.enable = enable;
  // 有子节点---重置所有子节点
  if (e.data.layers) {
    e.data.layers = layers.mapLayers(e);
    layers.setLayersEdit(e.data, e.level === 1);
  } else {
    layers.setLayersEdit(e.data);
  }
  // 有父节点--判断是否父节点下所有子节点都改变
  if (e.parent) {
    layers.setParentLayersEdit(e.parent, enable);
  }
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
// 拖拽结束
const handleNodeDrop = (params) => {
  if (params.data.level === 1) return;
  layers.updateActiveField('layerActive', '');
  getLayersSort(layers.sortLayers()).then((res) => {
    if (res.data.code !== 200) ElMessage.error('排序失败');
  });
};

// 双击改名 城市要素图层不允许重命名
const handleEditable = (data, node) => {
  // 禁止事件穿透
  const { event } = window;
  event.stopPropagation();
  if (state.isSceneState || node.level === 1 || data.areaCode || data.type === 'TileLayer') return;
  state.editableNode = data;
  state.activeName = cloneDeep(data.name);
};
const handleChangeLabel = (e) => {
  // 禁止事件穿透
  const { event } = window;
  event.stopPropagation();
  if (!e.name) {
    ElMessage.error('名称不能为空');
    e.name = state.activeName;
  } else {
    layers.setLayersEdit(cloneDeep(state.editableNode), false, '修改图层名称');
    state.editableNode = null;
  }
};

// 更新排序后数据---等待后台对接
const updateTreeNode = (status) => {
  const layerActive = cloneDeep(store.state.active.layerActive);
  // 当前选中的数据判断当前数据属于***(底图、我的数据、fun城市)
  const currentNode = cloneDeep(treeRef.value.getCurrentNode());
  const indexArr = String(currentNode.index)
    .split('-')
    .map((item) => Number(item));
  const layersLen = state.list[indexArr[0]].layers.length;
  if (
    (status === '置顶' && indexArr[1] === 0) ||
    (status === '置底' && indexArr[1] === layersLen - 1)
  )
    return;
  treeRef.value.remove(currentNode);
  if (status === '置顶') {
    state.list[indexArr[0]].layers.unshift(currentNode);
  } else {
    state.list[indexArr[0]].layers.push(currentNode);
  }
  state.list[indexArr[0]].layers = layers.initTreeData(state.list[indexArr[0]].layers, indexArr[0]);
  const data = state.list[indexArr[0]].layers.map((item, i) => {
    return {
      id: item.id,
      sortNo: i,
      stateId: store.state.active.updateActiveState.tableId
    };
  });
  getLayersSort(data);
  setTimeout(() => {
    treeRef.value.setCurrentKey(layerActive.id);
  }, 0);
};
// 设置右键菜单面板位置
const handleContentMenuPosition = (e, data) => {
  // 右键菜单弹窗宽度
  const menuWidth = document.getElementsByClassName('content-menu')[0]?.offsetWidth || 90;
  let { layerX } = e;
  if (300 - e.layerX < menuWidth) {
    layerX = e.layerX - menuWidth;
  }
  state.contentMenuPosition = { layerX, layerY: e.layerY, data };
};

// 显示右键面板
const handleContentMenu = (e, node, data) => {
  e.preventDefault();
  if (node.level === 2) {
    // 触发点击事件 点亮当前图层
    if (!state.isActive || state.isActive !== data.id) handleClick(data, node);
    if (node.parent.data.areaCode) {
      state.dataTool[2].disabled = true;
    } else if (node.data.type === 'TileLayer' && node.parent.data.name !== '我的数据') {
      if (node.data.name === '底图') state.dataTool[3].disabled = true;
      else state.dataTool[3].disabled = false;
      state.dataTool[2].disabled = true;
    } else {
      state.dataTool = state.dataTool.map((item) => {
        return {
          ...item,
          disabled: false
        };
      });
    }
    state.showContentMenu = true;
    handleContentMenuPosition(e, { node, data });
  } else if (state.showContentMenu) {
    state.showContentMenu = false;
  }
};

// 右键菜单选中
const handleClickMenu = (res) => {
  const { label } = res;
  store.commit('updateActiveField', {
    fields: ['layerOperation'],
    values: [{ title: label, disabled: false }]
  });
  state.showContentMenu = false;
};
watch(
  () => props.list,
  (n) => {
    if (!n) return;
    state.treeVisible = false;
    const data = cloneDeep(n);
    layers.initData(data).then(() => {
      const { layersAdd } = store.state.active;
      if (layersAdd) {
        const node = treeRef.value.getNode(layersAdd);
        if (node) handleClick(node.data, node);
      }
    });
  },
  { deep: true }
);

// 状态选中
watch(
  () => store.state.active.updateActiveState,
  (n) => {
    if (n && n.id && state.data) {
      state.activeState = n;
      treeRef.value.setCurrentKey(null);
      layers.clearLayerActive();
    }
  }
);
// 置顶、置底
watch(
  () => store.state.active.layerPosition,
  (newLayer) => {
    if (newLayer && newLayer.title) updateTreeNode(newLayer.title);
  }
);
// 切换效果模板
watch(
  () => store.state.active.styleType,
  () => {
    layers.clearLayerActive();
  }
);
// 删除
watch(
  () => store.state.active.layerRemove,
  (newRemove) => {
    if (newRemove && newRemove.id) treeRef.value.remove(newRemove);
  }
);
watch(
  () => store.state.active.layerActiveObj,
  (n) => {
    const { config } = n;
    nextTick(() => {
      // 如果是fun城市父级节点 不对树进行操作
      if (config.layers) return;
      treeRef.value.updateKeyChildren(config.id, cloneDeep(config));
    });
  }
);
watch(
  () => store.state.active.menu,
  (n) => {
    state.isSceneState = n?.label === '场景状态';
  }
);
onMounted(() => {
  nextTick(() => {
    // 监听鼠标左键点击事件
    document.addEventListener('click', (e) => {
      if (e.button === 0) {
        state.showContentMenu = false;
      }
    });
    if (props.list.length) layers.initData(cloneDeep(props.list));
  });
});
onBeforeUnmount(() => {
  // eslint-disable-next-line sonarjs/no-identical-functions
  document.removeEventListener('click', (e) => {
    if (e.button === 0) {
      state.showContentMenu = false;
    }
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
.paidTag {
  position: absolute;
  right: 5px;
  text-align: center;
  line-height: 1.1;
  padding: 3px;
  border-radius: 4px;
  border: none;
}
.unpaid {
  background: rgba(255, 122, 30, 0.12);
  color: #f32;
}
.iconfont-gouwuche {
  color: #bfbfbf;
  &:hover {
    color: #fff;
  }
}

.node-label {
  display: inline-block;
  width: 170px !important;
  height: 20px;
  line-height: 20px;
  text-align: left;
  margin: 0 !important;
  :deep(.el-input) {
    height: 20px;
    line-height: 20px;
    border: none !important;
    .el-input__wrapper {
      height: 20px;
      line-height: 20px;
      box-sizing: border-box;
    }
  }
}
:deep(.icon-item) {
  padding-right: 10px;
}
:deep(.node-icon) {
  font-size: 13px;
  margin-right: 6px;
  color: var(--system-color);
}
:deep(.iconfont-folder-close) {
  font-size: 14px;
  color: var(--system-text-color);
}
</style>
