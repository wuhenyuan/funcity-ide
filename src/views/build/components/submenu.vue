<template>
  <el-menu
    v-if="store.state.mutual.iconStatus || status"
    ref="suMenu"
    :unique-opened="true"
    class="nav"
    mode="horizontal"
    background-color="#373a47"
    text-color="#B4B7C1"
    menu-trigger="click"
    close-on-click-outside="true"
  >
    <el-sub-menu
      v-for="(item, index) in baseList"
      :key="index"
      class="nav-container"
      popper-class="nav-container"
      :index="index + ''"
      :teleported="false"
    >
      <template #title>
        <div class="subMenuTitle" @click="handleSubmenu(index)">{{ item.label }}</div>
      </template>
      <div
        class="menu-subInline flex"
        :style="`height:${activeMenu ? 400 : 418}px; max-height:${activeMenu ? 400 : 418}px;`"
      >
        <div class="menu-aside">
          <div class="menu-aside-list">
            <div
              v-for="(citem, cindex) in item.children"
              :key="cindex"
              :class="`menu-aside-item ${activeAside === cindex ? 'mapActive' : ''}`"
              :title="citem.label"
              @click.stop="handleActiveAside(cindex)"
            >
              {{ citem.label }}
            </div>
          </div>
          <template v-if="item.label === '我的'">
            <div v-if="item.label === '我的'" class="aside-operate flex flex-justify-between">
              <div
                class="iconfont iconfont-addIcon"
                title="添加分组"
                @click="handleOperate('openAddGroupDialog', item)"
              ></div>
              <div
                class="iconfont iconfont-subtract subtract"
                title="删除分组"
                @click="handleOperate('deleteGroup', item)"
              ></div>
            </div>
          </template>
        </div>
        <!-- 一级分类（(模型,图标)、我的） -->
        <!-- activeAside为左侧列表选中的索引 -->
        <div
          :class="[
            'menu-content flex flex-wrap',
            isExistSecondLevelMenu(item.children[activeAside]) ? 'menu-content-category' : ''
          ]"
        >
          <div v-if="isExistSecondLevelMenu(item.children[activeAside])" class="menu-tabs-box">
            <!-- 二级分类（例如：全部、工业、住宅等） -->
            <el-tabs v-model="categoryValue">
              <el-tab-pane
                v-for="tab in getCategoryTabs(item.children[activeAside].children)"
                :key="tab"
                :label="tab"
                :name="tab"
              >
              </el-tab-pane>
            </el-tabs>
          </div>
          <!-- 右侧内容 -->
          <div
            class="menu-content-list flex flex-wrap scrollContent"
            :style="`height: ${isExistSecondLevelMenu(item.children[activeAside]) ? 332 : 338}px`"
          >
            <div v-if="item.label === '我的'" class="usehove upload">
              <img
                class="add"
                :src="addImage"
                title="添加上传"
                @click="handleOperate('openUploadMaterialDialog', item)"
              />
              <span class="tips">上传图标</span>
            </div>
            <template v-if="item.children[activeAside]">
              <!-- 我的 -->
              <template v-if="item.label === '我的'">
                <el-menu-item
                  v-for="(subItem, subIndex) in item.children[activeAside].value"
                  :key="subIndex"
                  class="menu-content-item"
                  :index="`${index}-${subIndex}`"
                  @click="handleOperate('chooseMaterial', subItem)"
                >
                  <div
                    :class="`usehove ${
                      subItem.id === currentUploadAssets ? 'currentUploadAssets' : ''
                    }`"
                  >
                    <div
                      :class="`top-text ellipsis`"
                      :title="`${subItem.name}(${getUrlType(subItem.url)})`"
                    >
                      {{ subItem.name }}({{ getUrlType(subItem.url) }})
                    </div>
                    <i
                      class="top-close iconfont iconfont-closeToHomepage"
                      @click.stop="handleOperate('deleteMaterial', subItem)"
                    ></i>
                    <div v-if="activeMenu === index" class="inside-img">
                      <img
                        v-if="getMaterialCover(subItem)"
                        :src="getMaterialCover(subItem)"
                        @dragstart="handleOperate('dragstart', subItem)"
                        @dragend="handleOperate('dragAddComponent', $event)"
                      />
                      <!-- 没有封面则展示默认icon -->
                      <img
                        v-else
                        height="40px"
                        :src="getMaterialTypeIcon(subItem.resourceType)"
                        @dragstart="handleOperate('dragstart', subItem)"
                        @dragend="handleOperate('dragAddComponent', $event)"
                      />
                    </div>
                  </div>
                </el-menu-item>
              </template>
              <template v-else>
                <!-- 具体内容 -->
                <el-menu-item
                  v-for="(subItem, subIndex) in baseListDetail"
                  :key="`${index}-${subIndex}`"
                  class="menu-content-item"
                  :index="`${index}-${subIndex}`"
                  @click="handleAdd(subItem, true)"
                >
                  <div v-if="subItem" class="usehove">
                    <div
                      :class="`top-text ${subItem.isUpload ? 'ellipsis' : ''}`"
                      :title="`${subItem.label}`"
                    >
                      {{ subItem.label }}
                    </div>
                    <i
                      v-if="subItem.isUpload"
                      class="top-close iconfont iconfont-closeToHomepage"
                      @click.stop="handleDelete(subItem.option, subIndex)"
                    ></i>
                    <div v-if="activeMenu === index" class="inside-img">
                      <img
                        :src="setMinioUrl(subItem.img || subItem.url)"
                        @dragstart="markComponent(subItem)"
                        @dragend="dragAddComponent"
                      />
                    </div>
                  </div>
                </el-menu-item>
              </template>
            </template>
          </div>
          <div
            v-if="baseListDetail.length === 0"
            style="color: #b4b7c1; text-align: center; position: absolute; top: 50%; left: 50%"
          >
            暂无数据
          </div>
          <el-pagination
            v-if="baseListDetail.length"
            small
            style="width: 100%; text-align: center"
            :current-page="page.current"
            :page-size="page.pageSize"
            :page-sizes="[9, 18, 45, 99]"
            :pager-count="5"
            layout="slot, prev, pager, next, sizes"
            :total="page.total"
            @size-change="handleSizeChange"
            @current-change="hanldeCurrentChange"
          >
            <template #default>
              <span class="el-pagination__total is-first"> 共 {{ page.total }} 条 </span>
            </template>
          </el-pagination>
          <div class="setAssetsTips">点击或者拖拽添加模型/图标到场景</div>
        </div>
      </div>
    </el-sub-menu>
  </el-menu>
</template>
<script setup>
import { watch, ref, nextTick, defineProps, defineEmits } from 'vue';
import { useStore } from 'vuex';
import addImage from '@/assets/images/icon/add.png';
import { setMinioUrl } from '@/config';

const store = useStore();
const emits = defineEmits(['getSizeChange', 'getCurrentChange', 'handleSub']);
defineProps({
  baseList: {
    type: Array,
    default: () => []
  },
  baseListDetail: {
    type: Array,
    default: () => []
  },
  page: {
    type: Object,
    default: () => {}
  },
  status: {
    type: Boolean,
    default: false
  }
});
const activeMenu = ref(0);
const activeAside = ref(0);
const suMenu = ref(null);

// 判断是否存在二级分类
const isExistSecondLevelMenu = (data) => {
  return !!data?.children;
};

const handleSubmenu = (index) => {
  activeMenu.value = index;
  emits('handleSub', 'subIndex', index);
};

const getCategoryTabs = (list) => {
  // categoryList.value = [{ label: '全部', id: (list || []).map((item) => item.id) }, ...list];
  return ['全部', ...(list || []).map((item) => item.label)];
};

const handleActiveAside = (index) => {
  activeAside.value = index;
  emits('handleSub', 'aside', index);
};

const handleSizeChange = (val) => {
  emits('getSizeChange', val);
};
const hanldeCurrentChange = (val) => {
  console.log(val, 'val');
  emits('getCurrentChange', val);
};

const handleAdd = (val) => {
  store.commit('updateFile', val.url);
  store.commit('updateIconStatus', false);
};

const initComponentOption = () => {
  // const { id, label, url, img } = option;
  // switch (this.componentType) {
  //   case 'model':
  //     this.componentOption = { ...this.customMod.option };
  //     break;
  //   case 'icon':
  //     this.componentOption = { ...this.customIcon.option };
  //     break;
  //   default:
  //     this.componentOption = { ...this.volumeLight.option };
  // }
};
watch(
  () => store.state.mutual.iconStatus,
  (n) => {
    if (n) {
      nextTick(() => {
        emits('handleSub', 'open', null);
        suMenu.value.open('0');
      });
    } else {
      suMenu.value.close('0');
    }
  }
);

// 拖拽开始记录参数
const markComponent = (option) => {
  // e.preventDefault && e.preventDefault();
  initComponentOption(option);
};

const handleOperate = () => {
  // switch (type) {
  //   case 'openAddGroupDialog':
  //     break;
  //   default:
  //     break;
  // }
};
</script>
<style lang="scss" scoped>
@import './scss/navmenu.scss';

.nav {
  width: calc(100% - 641px);
  height: 40px;
  position: absolute;
  left: 300px;
  z-index: 10;
  border-bottom: rgba(24, 27, 36, 0.8);
  border-left: 1px solid var(--ft-color-black);
  :deep(.el-icon) {
    display: none;
  }
}
.menu-subInline {
  height: 400px;
  position: relative;
  .menu-aside {
    width: 84px;
    background-color: #1a1e28;
    height: 100%;
    overflow: auto;
    border-right: 1px solid var(--ft-color-black);
    position: relative;
    &-list {
      height: calc(100% - 30px);
      overflow: auto;
    }
    &-item {
      cursor: pointer;
      padding-left: 20px;
      font-size: 12px;
      height: 38px;
      line-height: 38px;
      text-align: left;
      color: #b4b7c1;
      width: calc(100% - 20px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      // padding: 0 20px;
      &.mapActive {
        background-image: var(--system-linear-color);
        color: var(--ft-color-white);
      }
      &.editIcon {
        padding: 0 10px;
        box-sizing: border-box;
        width: calc(100%);
        .el-input__inner {
          height: 28px;
          line-height: 28px;
        }
      }
      &.addIcon {
        padding-left: 30px;
        cursor: pointer;
        font-size: 20px;
        font-weight: bold;
      }
    }
    .aside-operate {
      position: absolute;
      bottom: 2px;
      left: 0;
      width: 100%;
      height: 24px;
      color: #b4b7c1;
      cursor: pointer;
      font-size: 12px;
      font-weight: bold;
      padding: 0 2px;
      box-sizing: border-box;
      div {
        line-height: 24px;
        text-align: center;
        width: 24px;
        height: 24px;
        box-sizing: border-box;
        background-color: #232630;
        // background-image: var(--system-linear-color);
      }
      .subtract {
        font-size: 14px;
        // padding-right: 2px;
      }
    }
  }
  .menu-content {
    width: 480px;
    // padding: 14px 12px;
    padding-bottom: 30px;
    background-color: #232630;
    overflow: auto;
    align-content: flex-start;
    display: block !important;
    &-list {
      width: 100%;
      overflow: auto;
      align-content: flex-start;
    }
    .setAssetsTips {
      position: absolute;
      left: 50%;
      bottom: 5px;
      transform: translate(calc(-50% + 43px));
      width: 100%;
      text-align: center;
      color: #b4b7c1;
      z-index: 10;
      pointer-events: none;
      line-height: 100%;
      font-size: 14px;
    }
  }
  .inside-img {
    width: 100%;
    height: 78px;
    line-height: 78px;
    text-align: center;
    background-color: var(--ft-color-black);
    img {
      width: 100%;
      max-height: 78px;
      object-fit: contain;
    }
  }
  .inside-img:hover {
    border-color: #006eff;
  }
  .usehove {
    width: 140px;
    height: 98px;
    border-radius: 4px;
    margin-bottom: 12px;
    position: relative;
    background-color: #4b4d58 !important;
    overflow: hidden;
    &.currentUploadAssets {
      box-shadow: 0 0 10px #642cff, 0 0 5px #642cff;
    }
    .top-close {
      font-size: 12px;
      height: 20px;
      position: absolute;
      top: -8px;
      right: 4px;
      z-index: 1000;
    }
    &:hover {
      .top-text {
        color: var(--ft-color-white);
      }
    }
    &.upload {
      margin: 0 8px;
    }
    .add {
      width: 100%;
      height: 100%;
      background-color: var(--ft-color-black);
      object-fit: contain;
      cursor: pointer;
    }
    .tips {
      position: absolute;
      color: #b4b7c1;
      width: 100%;
      text-align: center;
      top: 70px;
      left: 0;
      font-size: 14px;
    }
  }
}
:deep(.el-sub-menu) {
  &.is-active {
    .el-sub-menu__title {
      padding: 0 !important;
      border-bottom: 0px !important;
      background-color: rgb(55, 58, 71) !important;
      color: #b4b7c1 !important;
    }
  }
  .nav-container {
    inset-block-start: auto !important;
  }
}
</style>
