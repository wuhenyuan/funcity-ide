<!--
 * @Author: Su
 * @Date: 2024-02-27 16:39:52
 * @LastEditTime: 2024-03-07 10:11:33
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\resouceDialog\index.vue
-->
<template>
  <ft-dialog custom-class="resouceDialog" title="素材选择" :visible="true" @close="handleClose">
    <div class="header flex">
      <div
        :class="[`header-item`, { active: item.id === state.activeHeader }]"
        v-for="item in state.headerData"
        :key="item"
        @click="state.activeHeader = item.id"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="resouce-body flex">
      <!-- 左侧菜单 -->
      <div class="menu">
        <div
          @click.stop="handleClickMenu(item)"
          :class="[`menu-list`, { active: state.menuActive === item.id }]"
          v-for="item in state.headerData[state.activeHeader].list"
          :key="item.id"
          :title="item.name"
        >
          {{ item.name }}
        </div>
      </div>
      <!-- 右侧列表 -->
      <div class="content flex flex-wrap">
        <div
          class="upload-box"
          @click="state.showUploadResouce = true"
          v-if="state.activeHeader === 1"
        >
          <img :src="state.uploadImg" alt="" />
          <span class="upload-text">上传本应用资产</span>
        </div>
        <div class="img-item"></div>
      </div>
    </div>
  </ft-dialog>
  <uploadResouce v-if="state.showUploadResouce" v-model="state.showUploadResouce" />
</template>

<script setup>
import { onMounted, reactive, defineEmits, defineProps } from 'vue';
import { getAssetsGroup, getMinioLargeSystemPage } from '@/api/asset';
// import { getPublicResourceDetailList } from '@/api/build';
// import { menuTag } from '@/option/config';
import uploadResouce from '@/components/resouceDialog/uploadResouce.vue';

const emits = defineEmits(['update:modelValue']);
defineProps({
  modelValue: { type: String }
});
const state = reactive({
  showUploadResouce: false,
  activeHeader: 0,
  headerData: [
    // 使用大屏的资产
    { id: 0, name: '系统资产', mode: 'systemPageGroups', list: [] },
    { id: 1, name: '我的', mode: 'modelGroups', list: [] }
  ],
  resouceData: null,
  // 后续通过props
  accept: ['.png', '.jpg'],
  resourceType: 1,
  uploadImg:
    'data:image/png;base64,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',
  menuList: [
    {
      name: '标题栏',
      sortId: 22,
      status: 1,
      count: 37,
      createdBy: 'lchesism',
      createdTime: '2023-08-17 17:32:46',
      updatedBy: 'ceshiV10',
      updatedTime: '2023-12-26 17:05:15',
      id: 22,
      userId: 6
    },
    {
      name: '面板框',
      sortId: 25,
      status: 1,
      count: 44,
      createdBy: 'lchesism',
      createdTime: '2023-08-17 17:33:45',
      updatedBy: 'ceshiV10',
      updatedTime: '2023-12-26 17:05:10',
      id: 23,
      userId: 6
    },
    {
      name: '数据面板',
      sortId: 24,
      status: 1,
      count: 51,
      createdBy: 'lchesism',
      createdTime: '2023-08-17 17:34:07',
      updatedBy: 'ceshiV10',
      updatedTime: '2023-12-26 17:05:11',
      id: 24,
      userId: 6
    },
    {
      name: '圆',
      sortId: 27,
      status: 1,
      count: 41,
      createdBy: 'lchesism',
      createdTime: '2023-08-17 17:34:44',
      updatedBy: 'ceshiV10',
      updatedTime: '2023-12-26 17:05:07',
      id: 25,
      userId: 6
    }
  ],
  menuActive: null,
  menuData: []
});

// 获取图标资源
const getIconData = () => {
  getAssetsGroup().then((res) => {
    const { success, result } = res.data;
    if (!success) return;
    // 系统资产分组列表赋值
    Object.keys(result).forEach((item) => {
      state.headerData.forEach((subItem, subIndex) => {
        if (item === subItem.mode) {
          const resultData = result[item];
          state.headerData[subIndex].list =
            resultData?.list.length === 0 ? [{ name: '全部' }] : resultData?.list;
          state.headerData[subIndex].allCount = resultData?.allCount;
          // state.headerData[subIndex] = { ...resultData, ...state.headerData[subIndex] };
        }
      });
    });
  });
};
async function handleClickMenu(item) {
  if (state.menuActive === item.id) return;
  state.menuActive = item.id;
  const pageData = await getMinioLargeSystemPage({ size: 12, current: 1, groupIds: [item.id] });
  console.log(
    '%c [ pageData ]-153',
    'font-size:13px; background:#0eab17; color:#52ef5b;',
    pageData
  );
  // .then((res) => {
  //   const { success, result } = res;
  //   if (!success) return;
  //   state.menuData = result;
  //   console.log(
  //     '%c [ state.menuData ]-231',
  //     'font-size:13px; background:#aabae0; color:#eefeff;',
  //     state.menuData
  //   );
  // })
  // .catch((res) => {
  //   console.log('%c [ res ]-163', 'font-size:13px; background:#8e1053; color:#d25497;', res);
  // });
}

// 关闭
const handleClose = () => {
  emits('update:modelValue', false);
};
onMounted(() => {
  getIconData();
});
</script>

<style lang="scss" scoped>
:deep(.resouceDialog) {
  height: 600px;
  .el-dialog__header {
    text-align: left;
  }
  .el-dialog__body {
    padding: 10px 20px !important;
  }
}
.resouceDialog {
  position: fixed;
  //   left: calc(100% - 400px);
  //   top: calc(100% - 300px);
}
.header {
  height: 40px;
  line-height: 40px;
  position: relative;
  // border-bottom: 2px solid #e4e7ed;
  &::after {
    content: '';
    width: 100%;
    height: 2px;
    background: #e4e7ed !important;
    position: absolute;
    top: calc(100% - 2px) !important;
    left: 0;
  }
  &-item {
    font-size: 14px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.4) !important;
    text-align: center;
    padding: 0 20px !important;
    cursor: pointer;
    &.active {
      color: #ffffff !important;
      background: rgba(80, 84, 99, 0.8) !important;
      position: relative;
      &::after {
        content: '';
        width: 100%;
        height: 2px;
        background: rgb(126, 73, 240) !important;
        position: absolute;
        top: calc(100% - 2px) !important;
        left: 0;
        z-index: 1;
      }
    }
  }
}
.resouce-body {
  height: calc(100% - 52px);
  box-sizing: border-box;
  padding: 10px 0;
  .menu {
    width: 115px;
    height: 100%;
    overflow: auto;
    text-align: center;
    &-list {
      height: 40px;
      line-height: 40px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: rgba(255, 255, 255, 0.4);
      background: none;
      text-align: center;
      padding: 0 20px !important;
      cursor: pointer;
      &:hover {
        color: var(--white-color);
      }
      &.active {
        color: var(--white-color);
        background: var(--system-linear-color);
      }
    }
  }
  .content {
    width: calc(100% - 115px);
    .upload-box {
      margin: 7px 8px;
      width: 140px;
      height: 98px;
      border-radius: 4px;
      position: relative;
      background-color: #4b4d58 !important;
      overflow: hidden;
      cursor: pointer;
      line-height: 0;
      img {
        width: 100%;
        height: 100%;
        background: #000;
        object-fit: contain;
      }
      .upload-text {
        position: absolute;
        color: #b4b7c1;
        width: 100%;
        text-align: center;
        top: 80px;
        left: 0;
        font-size: 14px;
        z-index: 1;
      }
    }
  }
}
</style>
