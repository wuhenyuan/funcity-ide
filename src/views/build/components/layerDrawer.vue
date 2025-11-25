<!--
 * @Author: Su
 * @Date: 2023-10-16 11:22:40
 * @LastEditTime: 2024-06-06 15:55:17
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\components\layerDrawer.vue
-->
<template>
  <div class="layer-drawer">
    <div
      v-if="state.typeVisible"
      class="screenType"
      :style="{ height: state.typeDropDown ? '200px' : '30px' }"
    >
      <div class="screenType-header flex flex-center fs-14">
        <span class="type-title">状态</span>
        <div class="control-content">
          <span class="iconfont iconAdd iconfont-jiahao" @click="handleClickType('add')"></span>
          <span
            class="iconfont iconOpen iconfont-shangjiantou"
            @click="handleClickType('dropDown')"
          ></span>
        </div>
      </div>
      <div v-if="state.typeDropDown" class="screenType-content">
        <draggable
          :list="state.typeList"
          item-key="name"
          :chosen-class="isActive"
          @end="handleNodeDrop"
        >
          <template #item="{ element }">
            <div
              v-if="element.tableId !== 0"
              :class="[`type-list flex`, { isActive: element.id === state.activeType.id }]"
              @click="handleClickType('list', element)"
              @contextmenu.prevent="handleContentMenu($event, element)"
            >
              <span class="iconfont iconfont-yemian fs-12"></span>
              <ft-input
                v-if="state.editableNode && state.editableNode.id === element.id"
                v-model="element.name"
                :autofocus="true"
                class="node-label"
                @change="handleClickType('change', element)"
                @blur="handleBlur"
              ></ft-input>
              <span
                v-else
                :id="element.id"
                class="node-label fs-12"
                @dblclick.stop="handleDblClick(element)"
              >
                {{ element.name }}
              </span>
            </div>
          </template>
        </draggable>
      </div>
    </div>
    <contentMenu
      v-if="state.showContentMenu"
      :position="state.contentMenuPosition"
      @click="handleClickMenu"
    />
    <el-tabs
      v-model="state.active"
      type="border-card"
      class="tabs-container"
      :style="{ height: state.typeVisible ? 'calc(100% - 240px)' : 'calc(100% - 30px)' }"
      @tab-change="handleChange"
    >
      <el-tab-pane name="图层" label="图层">
        <div class="drawer-header flex flex-justify-evenly flex-align-center">
          <i
            v-for="item in state.toolBag"
            :key="item.id"
            :class="`iconfont fs-14 iconfont-${item.icon}`"
            :title="item.title"
            :disabled="item.disabled || !state.userTree.includes(item.title)"
            @click="handleClickBtn(item)"
          ></i>
        </div>
        <layerListCom
          :list="state.layerList"
          :user-tree="state.userTree"
          @to-pay="emits('toPay')"
        />
      </el-tab-pane>
      <!-- <el-tab-pane name="历史记录" label="历史记录">
        <div class="history-content">
          <template v-if="state.historyList.length === 0"> 暂无操作纪录 </template>
          <template v-else>
            <div
              :class="[`history-list`, { active: item.id === state.historyActive }]"
              v-for="item in state.historyList"
              :key="item.id"
              @click="handleClick(item)"
            >
              {{ item.historyName || item.type }}
            </div>
          </template>
        </div>
      </el-tab-pane> -->
    </el-tabs>
  </div>
</template>

<script setup>
import {
  defineEmits,
  onMounted,
  reactive,
  watch,
  defineProps,
  onBeforeUnmount,
  nextTick
} from 'vue';
import layerListCom from '@/views/build/components/layerList.vue';
import {
  getQueryByTimeList,
  getCityLayersRelationAdd,
  getCityLayersRelationDelete,
  getCityLayersRelationEdit,
  getCityLayersRelationSort
} from '@/api/build';
import { ElMessage, ElMessageBox } from 'element-plus';
import { cloneDeep, remove } from 'lodash';
import draggable from 'vuedraggable';
import contentMenu from './contentMenu.vue';
import store from '../../../store';

// eslint-disable-next-line sonarjs/no-duplicate-string
const emits = defineEmits(['handleBtn', 'handleSort', 'update:modelValue', 'toPay']);
const props = defineProps({
  modelValue: { type: Array },
  moduleId: { type: Number },
  data: { type: Array },
  stateList: { type: Array }
});
const topCofig = [
  { id: 1, title: '添加', icon: 'tianjia', disabled: false },
  { id: 2, title: '置顶', icon: 'zhiding', disabled: false },
  { id: 3, title: '置底', icon: 'zhidi', disabled: false },
  { id: 4, title: '复制', icon: 'copy', disabled: false },
  { id: 5, title: '删除图层', icon: 'shanchu1', disabled: false }
];
const state = reactive({
  showContentMenu: false,
  contentMenuPosition: { layerX: 0, layerY: 0 },
  typeVisible: false,
  typeList: [{ id: 0, name: '状态1' }],
  activeType: {},
  typeSort: [],
  typeDropDown: true,
  editableNode: null,
  active: '图层',
  toolBag: cloneDeep(topCofig),
  defaultLayer: [
    {
      id: 'layer-0',
      visible: true,
      label: '地面',
      renderPlugin: {
        type: 'fill'
      },
      symbol: {
        polygonFill: [0.54, 0.54, 0.54, 1],
        polygonOpacity: 1
      },
      extras: {
        currentMaterial: ''
      },
      zIndex: 0
    }
  ],
  layerList: props.data,
  historyList: [],
  historyActive: null,
  userTree: []
});
// 顶部按钮点击
const handleClickBtn = (params) => {
  if (params.disabled) return;
  if (!state.userTree.includes(params.title)) return;
  if (!params.disabled) emits('handleBtn', params);
};
const handleChange = (params) => {
  if (params === '历史记录') {
    const time = localStorage.getItem('historyCreatTime');
    getQueryByTimeList({ moduleId: props.moduleId, createdTime: time }).then((res) => {
      const { code, result } = res.data;
      if (code !== 200) return;
      state.historyList = result;
    });
  }
};

// const handleClick = (params) => {
//   if (state.historyActive === params.id) return;
//   state.historyActive = params.id;
// };
const addType = (type) => {
  if (state.typeList.length >= 15) {
    ElMessage.error('提示：场景最多支持15个状态!');
    return;
  }
  let name = `状态${state.typeList.length}`;
  const repeatName = state.typeList.filter((item) => item.name.split('（')[0] === name);
  if (repeatName.length > 0) {
    name = `状态${state.typeList.length}（${repeatName.length}）`;
  }
  // 新增默认以第一个状态数据为复制体
  getCityLayersRelationAdd({
    name,
    moduleId: props.moduleId,
    sourceStateId: state.typeList[0].tableId,
    sourceStyleType: Number(state.activeType.styleType)
  }).then((res) => {
    const { result } = res.data;
    try {
      state.typeList.push(result);
      emits('update:modelValue', state.typeList);
      // state.activeType = { ...state.typeList[state.typeList.length - 1] };
      if (type === 'init') {
        state.activeType = { ...state.typeList[1] };
        // 将默认状态修改为默认第2条
        store.commit('updateActiveField', {
          fields: ['updateActiveState'],
          values: [{ ...state.typeList[1] }]
        });
      }
    } catch {
      ElMessage.warning('新增状态失败');
    }
  });
};
// 状态点击
const handleClickType = (name, params) => {
  const { event } = window;
  switch (name) {
    case 'add':
      addType();
      break;
    case 'dropDown':
      state.typeDropDown = !state.typeDropDown;
      break;
    case 'list':
      // 状态切换
      if (state.activeType !== params) {
        state.activeType = params;
        store.commit('updateActiveField', {
          fields: ['updateActiveState'],
          values: [params]
        });
      }
      break;
    case 'change':
      // 禁止事件穿透
      event.stopPropagation();
      state.editableNode = null;
      getCityLayersRelationEdit({
        id: params.id,
        tableId: params.tableId,
        name: params.name,
        moduleId: props.moduleId,
        styleType: Number(state.activeType.styleType)
      });
      break;
    default:
      break;
  }
};
// 双击状态-用于修改状态名称
const handleDblClick = (params) => {
  state.editableNode = params;
};
// 右键点击
const handleClickMenu = (params) => {
  const activeNode = cloneDeep(state.activeType);
  if (params.label === '复制') {
    getCityLayersRelationAdd({
      name: `${activeNode.name}-副本`,
      moduleId: props.moduleId,
      sourceStateId: activeNode.tableId,
      sourceStyleType: Number(activeNode.styleType)
    }).then((copyData) => {
      const { result } = copyData.data;
      try {
        state.typeList.push(result);
      } catch {
        ElMessage.warning('复制状态失败');
      }
    });
  } else if (params.label === '删除') {
    if (state.typeList.length === 2) {
      ElMessage.error('提示：场景状态不能为空!');
      return;
    }
    ElMessageBox.confirm(`是否删除所选状态【${state.contentMenuPosition.data.name}】?`, '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      getCityLayersRelationDelete(state.contentMenuPosition.data.id)
        .then((res) => {
          const { code } = res.data;
          if (code !== 200) return false;
          return remove(state.typeList, (item) => item.id !== state.contentMenuPosition.data.id);
        })
        .then((res) => {
          try {
            state.typeList = res;
            emits('update:modelValue', state.typeList);
            handleClickType('list', state.typeList[1]);
          } catch {
            ElMessage.warning(`删除状态失败`);
          }
        });
    });
  }
};

watch(
  () => props.data,
  (n) => {
    state.layerList = n;
  },
  { deep: true }
);
watch(
  () => props.modelValue,
  (n) => {
    if (n.length === 0) return;
    state.typeList = n;
  },
  { deep: true }
);
watch(
  () => store.state.active.change,
  () => {
    handleChange(state.active);
    state.historyActive = null;
  }
);
watch(
  () => store.state.active.menu,
  (n) => {
    if (n && n.isSide) return;
    state.typeVisible = n?.label === '场景状态';
    if (state.typeVisible) {
      state.toolBag = state.toolBag.map((item) => {
        return { ...item, disabled: true };
      });
      // 状态列表长度为1 新增状态
      if (state.typeList.length <= 1) {
        state.activeType = { ...state.typeList[0] };
        addType('init');
      } else {
        state.activeType = { ...state.typeList[1] };
        // 将默认状态修改为默认第2条
        store.commit('updateActiveField', {
          fields: ['updateActiveState'],
          values: [{ ...state.typeList[1] }]
        });
      }
    } else if (store.state.active.updateActiveState.tableId !== 0) {
      state.toolBag = cloneDeep(topCofig);
      // 将默认状态修改为默认第一条
      store.commit('updateActiveField', {
        fields: ['updateActiveState'],
        values: [{ ...state.typeList[0] }]
      });
    }
  }
);
watch(
  () => [store.state.active.layerActive, store.state.active.isArea],
  ([n, isArea]) => {
    if (state.typeVisible) return;
    // 城市节点(建筑、水系等)
    if (n.areaCode) {
      state.toolBag = state.toolBag.map((item) => {
        return {
          ...item,
          disabled: item.title !== '添加'
        };
      });
    } else if (
      (isArea && isArea.area) ||
      n?.layers ||
      (n.name === '底图标注' && n.type === 'TileLayer')
    ) {
      state.toolBag = state.toolBag.map((item) => {
        return {
          ...item,
          disabled: item.title === '复制'
        };
      });
    } else if (n.name === '底图' && n.type === 'TileLayer' && n.tileType === 'baseMap') {
      // 如果当前是底图且类型为 TileLayer，禁用“删除图层”按钮
      state.toolBag = state.toolBag.map((item) => ({
        ...item,
        disabled: item.title === '删除图层' || item.title === '复制'
      }));
    } else {
      state.toolBag = cloneDeep(topCofig);
    }
  }
);
// 拖拽完成
const handleNodeDrop = () => {
  state.typeSort = state.typeList.map((item, index) => {
    return { id: item.id, sortNo: index };
  });
  getCityLayersRelationSort(state.typeSort).then(() => {
    try {
      emits('handleSort');
    } catch {
      ElMessage.error('排序失败');
    }
  });
};
// 显示右键面板
const handleContentMenu = (e, data) => {
  state.showContentMenu = true;
  handleClickType('list', data);
  state.contentMenuPosition = { layerX: e.layerX, layerY: e.layerY, data };
};
watch(
  () => store.state.active.userTree,
  (n) => {
    const layerDrawerRole = n.children.find((item) => item.name === 'layerDrawer');
    layerDrawerRole?.children.forEach((item) => {
      state.userTree.push(item.name);
    });
  }
);
watch(
  () => store.state.active.layerOperation,
  (n) => {
    if (n) {
      handleClickBtn(n);
    }
  }
);
onMounted(() => {
  nextTick(() => {
    window.addEventListener('click', (e) => {
      if (state.editableNode && e.target.nodeName !== 'INPUT') {
        state.editableNode = null;
      }
      state.showContentMenu = false;
    });
  });
});
onBeforeUnmount(() => {
  state.typeVisible = false;
});
</script>

<style lang="scss" scoped>
.layer-drawer {
  z-index: 1;
}
.tabs-container {
  height: calc(100% - 30px);
}
.drawer-header {
  // justify-content: flex-start;
  width: 100%;
  height: 39px;
  line-height: 39px;
  border-bottom: 1px solid var(--ft-color-black);
  box-sizing: border-box;
  i {
    margin-right: 10px;
    color: #bfbfbf;
    font-size: 12px;
    cursor: pointer;
    &:hover {
      color: var(--ft-color-white);
    }
    &[disabled='true'] {
      color: var(--system-text-color);
      opacity: 0.2;
      cursor: not-allowed;
      &:hover {
        color: var(--system-text-color);
      }
    }
  }
}
:deep(.el-tabs) {
  .el-tabs__header {
    height: 40px;
  }
  .el-tabs__nav-scroll,
  .el-tabs__nav {
    height: 100%;
  }
  .el-tabs__item {
    width: 100% !important;
  }

  .el-tabs__content {
    height: calc(100% - 16px) !important;
    overflow-y: hidden;
    box-sizing: border-box;
    padding: 0;
  }
}
:deep(.el-tree) {
  overflow: auto;
  height: calc(100% - 39px);
  .el-tree-node__children,
  .el-tree-node__content {
    .el-checkbox__inner {
      border: none !important;
      width: 20px;
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMAv59Af2DfIJNcE8UAAABhSURBVAjXY8AGWOGs4mAGCQMo27FDgLEJymZsU2GQUCiAcCQcGBib2FvAbJZWIF+BXQysiU2BAaQjQgHEYW4FSjAwt0H0OAAl2D2SIRyghElHWwHU8ibmjqQAqAQ7iIEJAKoEDhs04WuLAAAAAElFTkSuQmCC');
      background-color: transparent !important;
      background-size: contain;
      background-position: center;

      &::after {
        display: none !important;
      }
    }
    .is-checked .el-checkbox__inner {
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMA33+/IJ9AYGk5f3IAAABPSURBVAjXY8ALnCwajWBs147G4A4hCJtFoiOBQaNDBMzh6GhjYGDtaAZzLDoaGBjYOjoU4Bx2KMexox2hjEWiEWSAAdzowI4mJEuFGPADACzaFDeYKiYwAAAAAElFTkSuQmCC');
    }
  }
  .el-tree-node:not(.is-checked) {
    .el-checkbox__inner {
      background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAOBAMAAAA23ZrAAAAAG1BMVEUAAAD////////////////////////////////rTT7CAAAACHRSTlMAv59Af2DfIJNcE8UAAABhSURBVAjXY8AGWOGs4mAGCQMo27FDgLEJymZsU2GQUCiAcCQcGBib2FvAbJZWIF+BXQysiU2BAaQjQgHEYW4FSjAwt0H0OAAl2D2SIRyghElHWwHU8ibmjqQAqAQ7iIEJAKoEDhs04WuLAAAAAElFTkSuQmCC');
    }
  }
}
.history-content {
  height: 100%;
  overflow: auto;
  color: var(--ft-color-white);
  .history-list {
    height: 40px;
    line-height: 40px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
    text-align: left;
    box-sizing: border-box;
    padding-left: 10px;
    font-size: 13px;
    &:nth-child(odd) {
      background: rgba(61, 64, 73, 0.5) !important;
    }
    &.active {
      background-image: linear-gradient(
        180deg,
        rgba(138, 88, 231, 0.5) 0%,
        rgba(100, 44, 255, 0.5) 100%
      ) !important;
    }
  }
}
// 状态
.screenType {
  .screenType-header {
    height: 36px;
    line-height: 0.36rem;
    background: #3d404d;
    color: #b4b7c1;
    position: relative;
    .control-content {
      position: absolute;
      right: 10px;
      .iconfont {
        padding-left: 10px;
        cursor: pointer;
      }
    }
  }
  .screenType-content {
    height: calc(100% - 36px);
    overflow: auto;
    .type-list {
      width: 100%;
      height: 30px;
      line-height: 30px;
      text-align: left;
      padding: 0 6px 0 15px;
      box-sizing: border-box;
      color: var(--ft-color-white);
      cursor: pointer;
      .iconfont {
        padding-right: 4px;
      }
      .node-label {
        display: inline-block;
        width: 100%;
      }
      &.isActive {
        background: var(--system-linear-color);
      }
    }
  }
  :deep(.el-tree) {
    .el-tree-node,
    .el-tree-node__content {
      height: 30px !important;
    }
    .node-label {
      display: inline-block;
      width: calc(100% - 20px);
    }
  }
  .ft-input {
    margin-left: 0;
    :deep(.el-input) {
      border: none !important;
      height: 28px;
      .el-input__wrapper {
        height: 24px !important;
        font-size: 12px;
        padding: 0px 5px !important;
      }
    }
  }
}
</style>
