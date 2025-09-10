<!--
 * @Author: Su
 * @Date: 2023-10-09 16:39:19
 * @LastEditTime: 2024-03-12 14:23:01
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\display\index.vue
-->
<template>
  <div class="display-container fun-container" ref="displayContainer">
    <div class="fun-header flex">
      <img src="@img/frontop_logo.png" alt="" />
      <UserInfoVue />
    </div>
    <div class="display-content flex">
      <menuGroup @click="handleClickGroup" :update="state.updateGroup" />
      <div class="content-right">
        <!-- 精选模板 -->
        <templateBox v-model="state.showMoreTemplate" />
        <template v-if="!state.showMoreTemplate">
          <div class="main-header flex">
            <div class="flex">
              <!-- 排序 -->
              <el-dropdown
                :teleported="false"
                trigger="click"
                @command="handleOrderClick"
                @visible-change="handleOrderVisible"
              >
                <span class="el-dropdown-link">
                  {{ state.timeOrder }}
                  <i :class="`iconfont ${state.dropDownStatus}`"></i>
                </span>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item
                      v-model="state.page.sortType"
                      :command="item.label"
                      v-for="item in state.timeOrderList"
                      :key="item.id"
                    >
                      {{ item.label }}
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
              <span class="template-num">
                {{ state.page.total }}
                <span class="font-bold fs-16">/</span>
                {{ store.state.active.infoByApplication?.cityScenesNum }}
              </span>
            </div>
            <div class="search-box flex flex-center" v-if="roleIncludes('查询')">
              <!-- <el-button type="primary" @click="state.showLayerDialog = true">新建</el-button> -->
              <!-- 搜索 -->
              <el-input
                v-model="state.page.name"
                class="w-50 m-2"
                placeholder="请输入内容"
                @input="handleSeach"
              >
                <template #suffix>
                  <span class="iconfont iconfont-sousuo fs-14"></span>
                </template>
              </el-input>
              <!-- 平铺、列表显示 -->
              <!-- <div class="reveal-name flex flex-center" @click="handleClickReveal">
                {{ state.revealName }}
                <i
                  :class="`iconfont ${
                    state.revealName === '平铺'
                      ? 'iconfont-viewGrid-fill'
                      : 'iconfont-viewList-fill'
                  }`"
                ></i>
              </div> -->
            </div>
          </div>

          <!-- 平铺 -->
          <div
            :class="[
              'main-content vivify fadeInRight',
              { 'flex flex-wrap flex-row': state.revealName === '平铺' }
            ]"
            v-if="state.revealName === '平铺'"
          >
            <div
              class="main-list"
              @click="state.showLayerDialog = true"
              v-if="roleIncludes('新建')"
            >
              <div class="main-list__item">
                <img class="main-list-img" src="@img/bg/default_content_item_add.jpg" alt="" />
              </div>
              <div class="flex main-list-footer">
                <div class="name">新建空白场景</div>
              </div>
            </div>
            <div
              class="main-list"
              v-for="(item, index) in state.list"
              :key="item.id"
              @mouseover="item._menu = true"
              @mouseout="item._menu = false"
            >
              <div class="main-list__item">
                <img
                  class="main-list-img"
                  v-if="item.thumbnailUrl"
                  :src="setMinioUrl(item.thumbnailUrl)"
                  alt=""
                />
                <img class="main-list-img" v-else src="@img/bg/default_content_item.png" alt="" />
                <div class="content__menu flex-row" v-show="item._menu">
                  <div class="content__btn" @click="handleViews(item)" v-if="roleIncludes('预览')">
                    预览
                  </div>
                  <div class="content__btn" @click="handleEdits(item)" v-if="roleIncludes('编辑')">
                    编辑
                  </div>
                  <div class="content__view">
                    <el-tooltip content="发布配置" v-if="roleIncludes('发布')">
                      <span
                        class="iconfont iconfont-fabu1 fs-18"
                        @click="handleUtils(item, index, '发布')"
                      />
                    </el-tooltip>
                    <el-tooltip content="场景分享" v-if="roleIncludes('分享')">
                      <span
                        :class="[`iconfont iconfont-share fs-18`, { disabled: isDev }]"
                        @click="handleUtils(item, index, '分享')"
                      />
                    </el-tooltip>
                    <!-- <el-tooltip content="多人协作">
                      <span
                        :class="{
                          'iconfont iconfont-yaoqingjiaru fs-14': true,
                          'has-newApplication': item.newApplication
                        }"
                        @click="handleMulti(item, index)"
                      ></span>
                    </el-tooltip> -->
                    <el-tooltip content="传送" v-if="roleIncludes('传送')">
                      <span
                        :class="[`iconfont iconfont-chuansong fs-14`, { disabled: isDev }]"
                        @click="handleUtils(item, index, '传送')"
                      />
                    </el-tooltip>
                    <el-tooltip content="复制" v-if="roleIncludes('复制')">
                      <span
                        :class="[`iconfont iconfont-copy fs-14`, { disabled: isDev }]"
                        @click="handleUtils(item, index, '复制')"
                      />
                    </el-tooltip>
                    <el-tooltip content="修改" v-if="roleIncludes('修改')">
                      <span
                        class="iconfont iconfont-bianji fs-14"
                        @click="handleUtils(item, index, '修改')"
                      />
                    </el-tooltip>
                    <!-- <el-tooltip content="导出" v-if="userId == item.userId && item.type !== 3"> -->
                    <el-tooltip content="导出" v-if="roleIncludes('导出')">
                      <span
                        :class="[`iconfont iconfont-clouddownload fs-14`, { disabled: isDev }]"
                        @click="handleUtils(item, index, '导出')"
                      />
                    </el-tooltip>
                    <!-- <el-tooltip content="删除" v-if="userId == item.userId && item.type !== 3"> -->
                    <el-tooltip content="删除" v-if="roleIncludes('删除')">
                      <span
                        class="iconfont iconfont-shanchu1 fs-14"
                        @click="handleDel(item, index)"
                      />
                    </el-tooltip>
                  </div>
                </div>
              </div>

              <div class="flex main-list-footer">
                <div class="name" :title="item.name">{{ item.name || '未命名' }}</div>
                <div class="status">
                  <img
                    title="已发布"
                    v-if="item.status"
                    src="@img/icon/iconfont-yifabu.svg"
                    alt=""
                  />
                  <img title="未发布" v-else src="@img/icon/iconfont-weifabu.svg" alt="" />
                  <img
                    title="已分享"
                    v-if="item.shareStatus"
                    src="@img/icon/iconfont-yifenxiang.svg"
                    alt=""
                  />
                  <img title="未分享" v-else src="@img/icon/iconfont-weifenxiang.svg" alt="" />
                </div>
              </div>
            </div>
            <!-- </div> -->
          </div>
          <div
            :class="[
              'main-content vivify fadeInRight',
              { 'flex flex-wrap flex-row': state.revealName === '平铺' }
            ]"
            v-else
          >
            <div class="operation-btns">
              <el-button @click="handleDeleteBatch" class="purple">
                <i class="iconfont iconfont-shanchu1"></i>
                删除
              </el-button>
              <!-- <el-button type="purple"><i class="iconfont iconfont-fabu1"></i> 发布</el-button> -->
            </div>
            <el-table
              ref="multipleTableRef"
              :data="state.list"
              style="width: 100%"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" width="55" />
              <el-table-column prop="name" label="场景名称" width="130" show-overflow-tooltip>
                <template #default="scope">
                  <i class="iconfont iconfont-wenjianjia"></i>
                  {{ scope.row.name }}
                </template>
              </el-table-column>
              <el-table-column
                prop="createdTime"
                property="createdTime"
                label="创建时间"
                width="130"
              />
              <el-table-column
                prop="updatedTime"
                property="updatedTime"
                label="最后打开时间"
                width="130"
              />
              <el-table-column property="size" label="场景分享地址">
                <template #default="scope">
                  <div
                    @dblclick="copyText(shareUrl(scope.row.shareCode, 'shareScreen'))"
                    class="break-word"
                    v-if="scope.row.shareStatus"
                  >
                    {{ shareUrl(scope.row.shareCode) || '--' }}
                  </div>
                </template>
              </el-table-column>
              <el-table-column property="size" label="配置发布地址">
                <template #default="scope">
                  <div
                    @dblclick="copyText(getPublishUrl(scope.row.path))"
                    class="break-word"
                    v-if="scope.row.status"
                  >
                    {{ getPublishUrl(scope.row.path) }}
                  </div>
                </template>
              </el-table-column>
              <el-table-column property="backgroundUrl" label="图片" width="80">
                <template #default="scope">
                  <el-image
                    class="list-item-img"
                    :src="setMinioUrl(scope.row.thumbnailUrl)"
                    :zoom-rate="1.2"
                    :max-scale="7"
                    :min-scale="0.2"
                    :initial-index="400"
                    fit="contain"
                    v-if="scope.row.thumbnailUrl"
                  />
                </template>
              </el-table-column>
              <el-table-column property="status" label="发布状态" width="80">
                <template #default="scope">
                  <span :data-status="scope.row.status ? '已发布' : '未发布'">
                    {{ scope.row.status ? '已发布' : '未发布' }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column property="shareStatus" label="分享状态" width="80">
                <template #default="scope">
                  <span :data-status="scope.row.shareStatus ? '已分享' : '未分享'">
                    {{ scope.row.shareStatus ? '已分享' : '未分享' }}
                  </span>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <el-pagination
            @current-change="handleCurrentChange"
            :page-size="state.page.size"
            :current-page="state.page.current"
            background
            layout="total,prev, pager, next"
            :total="state.page.total"
            class="flex-center"
          />
        </template>
      </div>
    </div>
  </div>
  <!-- 新增、修改 -->
  <addScene
    v-model="state.showLayerDialog"
    :page="state.page"
    :data="state.activeInfo"
    @close="
      state.showLayerDialog = false;
      state.activeInfo = {};
    "
    @update="updateEdit"
  />
  <!-- 分享 -->
  <shareScene
    v-if="state.isShare"
    :visible="state.isShare"
    @close="handleCloseDialog"
    :info="state.activeInfo"
  />
  <!-- 发布 -->
  <release-scene
    v-if="state.isRelease"
    :visible="state.isRelease"
    @close="handleCloseDialog"
    :info="state.activeInfo"
  />
  <!-- 传送 -->
  <transmission
    v-if="state.isTransmission"
    :visible="state.isTransmission"
    :info="state.activeInfo"
    @close="state.isTransmission = false"
  />
  <!-- 编辑 -->
  <!-- <editScene
    v-if="state.isEdit"
    :visible="state.isEdit"
    :info="state.activeInfo"
    @update="updateEdit"
    @close="state.isEdit = false"
  /> -->
  <ExportComp
    v-model="state.exportDialog"
    v-if="state.exportDialog"
    @close-export="state.exportDialog = false"
    :export-data="{ info: state.exportCityInfo }"
  />
  <paymentDialog
    :sceneId="state.activeInfo.id"
    :amount="state.notPurchaseArea.amount"
    :not-purchase-area="state.notPurchaseArea.notPurchaseCityArea"
    v-model="state.showPayment"
    v-if="state.showPayment"
    @closeDialog="state.showPayment = false"
  />
</template>

<script setup>
import { computed, onMounted, reactive, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { getActive } from '@/utils/auth';
import addScene from '@/components/addScene.vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import {
  cityScenesCopy,
  cityScenesList,
  cityScenesDelete,
  cityScenesDeleteBatch
} from '@/api/display';
import { formatDate, copyText } from '@/utils/util';
import { setMinioUrl } from '@/config';
import { cloneDeep } from 'lodash';
import ExportComp from '@/views/display/components/export.vue';
import { roleEquitiesMessage } from '@/option/applicationConfig';
import paymentDialog from '@/components/layer/paymentDialog.vue';
import { getNotPurchaseArea } from '@/api/build';
import shareScene from './components/shareScene.vue';
import releaseScene from './components/releaseScene.vue';
import UserInfoVue from './components/UserInfo.vue';
import menuGroup from './components/menuGroup.vue';
import transmission from './components/transmission.vue';
// import editScene from './components/editScene.vue';
import templateBox from './components/templateBox.vue';

const { VITE_APP_WEBSITE_HOME, VITE_APP_PUBLIC_PATH, VITE_APP_RESOURCE_BASE_URL } = getAllEnv();

const router = useRouter();
const store = useStore();
const state = reactive({
  shareBaseUrl: VITE_APP_PUBLIC_PATH,
  baseUrl: VITE_APP_RESOURCE_BASE_URL,
  showMoreTemplate: false,
  dialogType: '',
  // 支付弹窗显隐
  showPayment: false,
  // 当前场景未购买城市
  notPurchaseArea: {},
  // 发布弹窗显隐
  isRelease: false,
  // 分享弹窗显隐
  isShare: false,
  // 编辑弹窗显隐
  isEdit: false,
  // 导出弹窗显隐
  exportDialog: false,
  // 导出的城市信息
  exportCityInfo: {},
  activeInfo: {},
  activeIndex: -1,
  showLayerDialog: false,
  // 传送弹窗显隐
  isTransmission: false,
  updateGroup: 0,
  dropDownStatus: 'iconfont-shangjiantou',
  timeOrder: '使用时间降序',
  timeOrderList: [
    { id: '1', label: '使用时间降序' },
    { id: '2', label: '使用时间升序' },
    { id: '3', label: '创建时间降序' },
    { id: '4', label: '创建时间升序' }
  ],
  revealName: '平铺',
  projectActive: 1,
  projectList: [
    { id: 1, label: '我的项目' },
    { id: 2, label: '分享' }
  ],
  page: {
    size: 18,
    current: 1,
    stockType: 0,
    name: '',
    sortType: '2',
    userId: null,
    groupId: -2,
    total: 1
  },
  activeMenu: 0,
  checkedArr: '',
  list: [],
  userTree: []
});
// const userId = computed(() => {
//   const userInfo = getActive('userInfo');
//   return userInfo.id;
// });
// 是否是线上环境(腾讯云、联通云、阿里云)
const isDev = computed(() => {
  // process.env.VITE_APP_ENV === 'production';
  return false;
});
const shareUrl = (shareCode) => {
  const base = window.location.hash ? `${window.location.origin}/#` : window.location.origin;
  return shareCode ? `${base}${state.shareBaseUrl}shareScreen/${shareCode}` : null;
};
const roleIncludes = (role) => {
  return state.userTree.includes(role);
};
// 获取配置发布地址
const getPublishUrl = (url) => {
  return `${state.baseUrl}${url}`;
};
const getList = () => {
  state.page.size = state.revealName === '平铺' ? 9 : 20;
  const params = cloneDeep(state.page);
  delete params.total;

  cityScenesList(params).then((res) => {
    const { data } = res;
    if (data.code !== 200) return;
    const { records, total, current } = data.result;
    state.list = records.map((item) => {
      return { ...item, _menu: false };
    });
    state.page.current = current;
    state.page.total = total;
  });
};
const handleOrderVisible = (params) => {
  state.dropDownStatus = params ? 'iconfont-xiajiantou' : 'iconfont-shangjiantou';
};
// const handleClickReveal = () => {
//   state.revealName = state.revealName === '平铺' ? '列表' : '平铺';
//   state.page.current = 1;
//   getList();
// };
// 预览
const handleViews = (params) => {
  window.open(`${VITE_APP_PUBLIC_PATH}cityView/${params.id}`, '_blank');
};
// 进入编辑页
const handleEdits = (params) => {
  window.localStorage.setItem('historyCreatTime', new Date().toLocaleString().replaceAll('/', '-'));
  window.localStorage.setItem('routePath', `/cityBuild/${params.id}`);
  router.push({ path: `/cityBuild/${params.id}` });
};
// 翻页
const handleCurrentChange = (params) => {
  state.page.current = params;
  getList();
};
// 搜索
const handleSeach = () => {
  // if (!state.page.name) return;
  state.page.current = 1;
  getList();
};
// 场景删除
const handleDel = (params) => {
  ElMessageBox.confirm(`是否确认永久删除该应用? 【${params?.name || '未命名'}】`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  })
    .then(() => {
      cityScenesDelete(params.id).then((res) => {
        if (res.data.code === 200) {
          ElMessage.success('删除成功');
          getList();
          state.updateGroup = Date.now();
        } else ElMessage.error('删除失败');
      });
    })
    .catch(() => {
      ElMessage.warning('已取消');
    });
};
// 批量删除
const handleDeleteBatch = () => {
  if (!state.checkedArr) {
    ElMessage.warning('请勾选需要删除的数据!');
    return;
  }
  ElMessageBox.confirm(`是否确认批量永久删除应用?`, '提示', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning'
  })
    .then(() => {
      cityScenesDeleteBatch(state.checkedArr).then((params) => {
        if (params.data.code === 200) {
          ElMessage.success('删除成功');
          getList();
          state.updateGroup = Date.now();
        } else ElMessage.error('删除失败');
      });
    })
    .catch(() => {
      ElMessage.warning('已取消');
    });
};
const isVIPTemp = (params) => {
  const userRole = store.state.active.infoByApplication.userInfo.roleAuthorizationList.find(
    (item) => item.applicationCode === 'City'
  );
  if (userRole && userRole.roleName === '免费版' && params.type === 4) {
    roleEquitiesMessage(
      {
        msg: '场景中应用了VIP效果模版，该功能无法使用',
        btn: '获取VIP权限',
        cancelBtn: '切换免费效果模版'
      },
      () => {
        handleEdits(params);
      }
    );
  } else {
    state.isRelease = true;
  }
};
// eslint-disable-next-line sonarjs/cognitive-complexity
const handleUtils = (params, index, type) => {
  const data = ['分享', '传送', '复制', '导出'];
  if (data.some((item) => item === type) && isDev.value) {
    return;
  }
  state.activeInfo = params;
  state.activeIndex = index;
  switch (type) {
    case '发布':
      getNotPurchaseArea(params.id, true).then((res) => {
        const { result, code } = res.data;
        if (code !== 200) return;
        if (result.notPurchaseCityArea.length > 0) {
          state.showPayment = true;
          state.notPurchaseArea.amount = result.notPurchaseTotalPrice;
          state.notPurchaseArea.notPurchaseCityArea = result.notPurchaseCityArea;
        } else {
          isVIPTemp(params);
        }
      });
      break;
    case '分享':
      state.isShare = true;
      break;
    case '传送':
      state.isTransmission = true;
      break;
    case '复制':
      ElMessageBox.confirm(`是否确认复制该应用？`, '提示', {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning'
      }).then(() => {
        const { cityScenesNum } = store.state.active.infoByApplication;
        const { total } = state.page;
        if (cityScenesNum <= total) {
          roleEquitiesMessage();
          return;
        }
        cityScenesCopy({
          ...params,
          applicationCode: 'City',
          status: false,
          hasPassword: false,
          password: '',
          shareStatus: false,
          shareCode: '',
          hasExpirationTime: false,
          expirationTime: '',
          groupId: 0,
          createdTime: formatDate(),
          updatedTime: formatDate()
        }).then((res) => {
          // try {
          if (res.data.code === 985) {
            roleEquitiesMessage();
          } else {
            ElMessage.success(res.data.message);
            state.page.current = 1;
            getList();
          }
          // } catch {
          //   ElMessage.error('复制场景失败！');
          // }
        });
      });

      break;
    case '修改':
      state.isEdit = true;
      state.showLayerDialog = true;
      break;
    case '导出':
      getNotPurchaseArea(params.id, true).then((res) => {
        const { result, code } = res.data;
        if (code !== 200) return;
        if (result.notPurchaseCityArea.length > 0) {
          state.showPayment = true;
          state.notPurchaseArea.amount = result.notPurchaseTotalPrice;
          state.notPurchaseArea.notPurchaseCityArea = result.notPurchaseCityArea;
        } else {
          state.exportDialog = true;
          state.exportCityInfo = { exportCityID: params.id, exportCityName: params.name };
        }
      });
      break;
    default:
      break;
  }
};
const handleOrderClick = (params) => {
  const activeOrder = state.timeOrderList.filter((item) => item.label === params)[0];
  state.page = {
    ...state.page,
    current: 1,
    total: 1,
    sortType: activeOrder?.id
  };
  getList();
  state.timeOrder = params;
};
const handleSelectionChange = (params) => {
  state.checkedArr = params.map((item) => item.id).join(',');
};
const handleClickGroup = (params) => {
  state.page.groupId = params.id;
  getList();
};
const handleCloseDialog = (res) => {
  const { type } = res;
  if (type === '分享') {
    state.list[state.activeIndex] = {
      ...state.list[state.activeIndex],
      hasPassword: res.hasPassword,
      password: res.password,
      shareStatus: res.status
    };
    state.isShare = false;
  } else if (type === '发布') {
    state.list[state.activeIndex].status = res.status;
    state.list[state.activeIndex].path = res.path;
    state.isRelease = false;
  }
};
// 场景卡片编辑
const updateEdit = () => {
  getList();
  state.updateGroup = Date.now();
};
watch(
  () => store.state.active.userTree,
  (n) => {
    if (n) {
      const resList = [];
      n?.children.forEach((item) => {
        resList.push(item.name);
      });
      state.userTree = resList;
    }
  },
  { immediate: true, deep: true }
);
watch(
  () => store.state.active.activeOption,
  (n) => {
    state.list.push(n);
  },
  { immediate: true, deep: true }
);
onMounted(async () => {
  if (getActive('userInfo')) {
    state.page.userId = getActive('userInfo').id;
  } else {
    window.open(`${VITE_APP_WEBSITE_HOME}`, '_self');
  }
  state.list = [];
  store.commit('updateActiveField', {
    fields: ['displayList'],
    values: [state.list]
  });
  getList();
});
</script>

<style lang="scss" scoped>
.display-container {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #181a24;
  .fun-header {
    width: 100%;
    height: 60px;
    background-image: url('@img/bg/data_top_bg.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    text-align: left;
    justify-content: space-between;
  }
  .display-content {
    width: 100%;
    height: calc(100% - 60px);
    .content-left {
      width: 260px;
      height: 100%;
      background-image: url('@img/bg/left_list_bg.png');
      background-size: 100% 100%;
      background-repeat: no-repeat;
      padding-top: 50px;
    }
    .content-right {
      width: calc(100% - 260px);
      height: 100%;
      padding: 20px 40px 10px 40px;
      box-sizing: border-box;
      .main-header {
        justify-content: space-between;
        align-items: center;
        .template-num {
          margin-left: 20px;
          font-size: 14px;
          color: #606266;
          text-align: right;
          font-weight: bold;
        }
        .reveal-name {
          padding-left: 20px;
          width: 100px;
          color: var(--system-text-color);
          font-size: 14px;
          cursor: pointer;
          .iconfont {
            padding-left: 5px;
          }
        }
        .project-operate {
          .list {
            color: var(--system-text-color);
            margin-right: 20px;
            padding-bottom: 10px;
            cursor: pointer;
            &.isActive {
              border-bottom: 2px solid var(--system-text-color);
            }
          }
        }
        .el-button {
          width: 120px;
          height: 30px;
          line-height: 30px;
          color: #fff;
          // background: -webkit-gradient(linear, left top, left bottom, from(#8b58e7), to(#642cff));
          background: var(--system-linear-color);
          border-radius: 50px;
          border: none;
          padding: 0;
          font-size: 14px;
          margin-right: 20px;
        }
        // .el-input {
        //   margin-right: 20px;
        // }
      }
      .main-content {
        width: 100%;
        height: 510px;
        // height: calc(100% - 60px);
        box-sizing: border-box;
        padding: 10px 0;
        // overflow: auto;
        overflow: hidden;
        flex-wrap: wrap;
        align-content: baseline;
        // justify-content: space-around;
        // background: #2e2f36;
        .main-list {
          width: 296px;
          height: 197px;
          // margin: 14px 30px;
          margin-left: 0;
          margin-top: 14px;
          margin-bottom: 14px;
          margin-right: calc((100% - 296px * 5) / 4);
          border-radius: 0 0 6px 6px;
          position: relative;
          display: flex;
          -webkit-box-orient: vertical;
          -webkit-box-direction: normal;
          flex-direction: column;
          border: none;
          background-color: #292b38;
          overflow: hidden;
          box-sizing: border-box;
          font-family: Source Han Sans CN-Normal, Source Han Sans CN;
          border-width: 1px;
          border: 1px solid #181a24;
          &:nth-child(5n + 5) {
            margin-right: 0;
          }
          .main-list__item {
            position: relative;
            height: calc(100% - 45px);
            overflow: hidden;
            .main-list-img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }

          .main-list-footer {
            height: 45px;
            line-height: 45px;
            justify-content: space-between;
            color: #bcc9d4;
            font-size: 14px;
            padding: 0 10px;
            box-sizing: border-box;
            .name {
              max-width: 200px;
              text-overflow: ellipsis;
              overflow: hidden;
              white-space: nowrap;
              border: 1px solid transparent;
            }
            .status {
              img {
                width: 14px;
                height: 14px;
                padding-left: 6px;
                cursor: pointer;
              }
              span {
                padding-left: 6px;
                font-size: 14px;
                &.active {
                  color: var(--purple-color);
                }
              }
            }
          }
          &:hover {
            border: 1px solid #4e52f2;
            .main-list-img {
              transition: all 0.3s linear;
              transform: scale(1.1);
            }
          }
        }
        // .main-list:nth-child(6n) {
        //   margin-right: 0 !important;
        // }
        .operation-btns {
          text-align: left;
          margin-bottom: 10px;
          .el-button {
            width: 120px;
            height: 30px;
            line-height: 30px;
            font-size: 14px;
            border-radius: 6px 6px 0 0;
            padding: 0 10px;
            letter-spacing: 2px;
          }
          // color: var(--system-text-color) !important;
        }
        :deep(.el-table) {
          height: calc(100% - 40px);
          .el-table__body-wrapper {
            overflow: auto;
          }
          .cell {
            box-sizing: border-box !important;
            color: var(--white-color);
            span[data-status='已发布'],
            span[data-status='已分享'] {
              color: var(--system-color);
            }
          }
          span[data-status='0'] {
            padding: 5px 10px;
            background: #ff5500;
            border-radius: 6px;
            color: var(--white-color);
            cursor: default;
          }
        }
        .list-item-img {
          width: 60px;
          height: 40px;
        }
      }
    }
  }
}
.content__menu {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
  background: rgba(29, 38, 46, 0.8);
  align-items: center;
  display: flex;
  justify-content: space-around;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  .content__btn {
    width: 56px;
    height: 26px;
    line-height: 26px;
    font-size: 12px;
    border: none;
    padding: 0;
    margin: 0 5px;
    border-radius: 4px 4px 4px 4px;
    background-image: linear-gradient(180deg, #8b58e7, #642cff);
    color: #fff;
    cursor: pointer;
  }
  .content__view {
    position: absolute;
    top: 70%;
    span {
      color: #fff;
      margin-right: 10px;
      cursor: pointer;
      position: relative;
      &.disabled {
        opacity: 0.5;
        cursor: no-drop;
        // pointer-events: none;
      }
    }
  }
}
:deep(.el-carousel) {
  .el-carousel__arrow {
    display: none;
  }
}
</style>
