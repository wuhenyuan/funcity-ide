<!--
 * @Author: Su
 * @Date: 2024-02-27 16:39:52
 * @LastEditTime: 2024-02-28 11:42:46
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\resouceDialog\index.vue
-->
<template>
  <ft-dialog title="素材选择" :visible="true">
    <div class="header flex">
      <div
        :class="[`header-item`, { active: item === state.activeHeader }]"
        v-for="item in state.headerData"
        :key="item"
        @click="state.activeHeader = item"
      >
        {{ item }}
      </div>
      <div class="header-item"></div>
    </div>
    <div class="resouce-body">
      <div class="menu"></div>
    </div>
  </ft-dialog>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { getAssetsGroup } from '@/api/asset';
import { getPublicResourceDetailList } from '@/api/build';
import { menuTag } from '@/option/config';

const state = reactive({
  activeHeader: '系统资产',
  headerData: ['系统资产', '我的']
});
// 顶部图标和模型
const categoryValue = ref('全部');
const baseIndex = ref(0);
// const subStatus = ref(false);
const baseListDetail = ref([]);
const categoryList = ref([]);
const activeMenu = ref(0);
const activeAside = ref(0);
// const openArray = ref([]);
const page = ref({
  pageSize: 9,
  current: 1,
  total: 0
});
const topMenu = ref([
  [
    { label: '模型', children: [], minioType: '2' },
    { label: '我的', children: [], minioType: '1' }
  ],
  [
    {
      label: '图标',
      id: 0,
      minioType: '2',
      children: []
    },
    { label: '我的', id: 1, minioType: '1', children: [] }
  ]
]);
// 获取系统资产的具体内容
const getSystemBaseListDetail = async (category = '全部') => {
  if (!(activeMenu.value === 0 || categoryList.value.length || baseIndex.value === 1)) return;
  let id;
  // 模型
  if (baseIndex.value === 0) id = categoryList.value.find((item) => item.label === category)?.id;
  // 图标
  else id = topMenu.value[baseIndex.value][0].children[activeAside.value]?.id;
  if (!id) return;
  const groupIds = Array.isArray(id) ? id : [id];
  if (!groupIds.length) {
    baseListDetail.value = [];
    return;
  }
  const detail = await getPublicResourceDetailList({
    size: page.value.pageSize, // 每页放多少个
    current: page.value.current, // 当前页码
    groupIds
  }).then((res) => res.data);
  const { success, result } = detail;
  if (!success) return;
  baseListDetail.value = result.records;
  page.value.total = result.total;
  if (baseListDetail.value.length === 0 && page.value.current !== 1) page.value.current = 1;
};
// 获取图标资源
const getIconData = () => {
  getAssetsGroup().then((res) => {
    const { success, result } = res.data;
    if (!success) return;
    // 系统资产
    const systemDataList = result?.systemModelGroups?.list || [];
    // 我的资产
    const personalDataList = result?.modelGroups?.list || [];
    const count = result?.modelGroups?.count || 0;
    // 系统资产分组列表赋值
    topMenu.value[baseIndex.value][0].children = systemDataList[baseIndex.value]?.list;
    // 二级分类恢复默认值
    categoryValue.value = '全部';
    // activeMenu: 模型/图标为0,我的为1
    if (activeMenu.value === 0 && baseIndex.value < 2) {
      setTimeout(() => getSystemBaseListDetail(categoryValue.value), 50);
    }
    // 我的资产分组列表赋值
    // baseIndex: 0为模型，1为图标 分别对应isSub的component-model和component-icon
    topMenu.value[baseIndex.value][1].allCount = count;
    const updataChildren = [
      ...personalDataList.map((item) => {
        return {
          ...item,
          label: item.name
        };
      }),
      {
        ...menuTag.assets[1].children[0],
        count: res.data?.result?.modelGroups?.unCount
      }
    ];
    topMenu.value[baseIndex.value][1].children = updataChildren;
    console.log(
      '%c [ topMenu ]-126',
      'font-size:13px; background:#c7becc; color:#ffffff;',
      topMenu
    );
    // if (activeMenu.value === 1) getChildDataList();
  });
};

onMounted(() => {
  getIconData();
});
</script>

<style lang="scss" scoped>
:deep(.el-dialog) {
  height: 600px;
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
</style>
