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
    <contentMenu
      v-if="state.showContentMenu"
      :position="state.contentMenuPosition"
      @click="handleClickMenu"
    />
    <el-tabs
      v-model="state.active"
      type="border-card"
      class="tabs-container"
      :style="{ height: 'calc(100% - 240px)' }"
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
import { getQueryByTimeList } from '@/api/build';
import { cloneDeep } from 'lodash';
import contentMenu from './contentMenu.vue';
import store from '../../../store';

// eslint-disable-next-line sonarjs/no-duplicate-string
const emits = defineEmits(['handleBtn', 'toPay']);
const props = defineProps({
  moduleId: { type: Number },
  data: {
    type: Array,
    default: () => {
      return [];
    }
  }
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

watch(
  () => props.data,
  (n) => {
    state.layerList = n;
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
</style>
