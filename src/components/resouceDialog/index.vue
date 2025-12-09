<!--
 * @Author: Su
 * @Date: 2024-02-27 16:39:52
 * @LastEditTime: 2024-05-28 10:06:06
 * @LastEditors: su
 * @Description: 资源选择弹窗
 * @FilePath: \funcity-ide\src\components\resouceDialog\index.vue
-->
<template>
  <div class="resouce-container">
    <div class="header flex">
      <div
        v-for="item in state.headerData"
        :key="item"
        :class="[`header-item`, { active: item.id === state.activeHeader }]"
        @click="handleChangeTab(item)"
      >
        {{ item.name }}
      </div>
      <div class="tools flex flex-center">
        <ft-sidenav
          v-model="state.time"
          label="时间"
          :active="true"
          :data="[1, 2]"
          @change="getAssetDetailList(1)"
        />
        <ft-select
          v-if="state.activeHeader === 1"
          v-model="state.customResourceType"
          style="width: auto; margin-right: 10px"
          :dic="state.customResourceTypeList"
          @change="getAssetDetailList(1)"
        ></ft-select>
        <el-input
          v-model="state.search"
          placeholder="输入关键字搜索"
          prefix="<span class='iconfont fs-14 iconfont-sousuo'></span>"
          :clearable="true"
          @change="getAssetDetailList(1)"
        >
          <template #suffix>
            <span class="iconfont iconfont-sousuo fs-14"></span>
          </template>
        </el-input>
      </div>
    </div>
    <div class="resouce-body flex">
      <!-- 左侧菜单 -->
      <div class="menu-background-asset">
        <div :class="`menu ${props.isAddLayer ? 'menu-is-add-layer' : ''}`">
          <div
            v-for="item in state.headerData[state.activeHeader].list"
            :key="item.id"
            :class="[
              `menu-list`,
              { active: state.menuActive === item.id || state.menuActive?.id === item.id }
            ]"
            :title="item.label"
            @click.stop="handleClickMenu(item)"
          >
            <div class="menu-label text-overflow">
              <span class="iconfont iconfont-folder-close fs-12"></span>
              {{ item.label || item.name }}
            </div>
            <div v-if="item.list" class="subMenu">
              <div
                v-for="subItem in item.list"
                :key="subItem.id"
                :class="[
                  `subMenu-list text-overflow`,
                  {
                    active:
                      state.menuActive === `${subItem.id}` ||
                      state.menuActive?.id === `${subItem.id}`
                  }
                ]"
                @click.stop="handleClickMenu(subItem)"
              >
                <span class="iconfont iconfont-folder-close fs-12"></span>
                {{ subItem.label || subItem.name }}
              </div>
            </div>
          </div>
        </div>
        <div v-if="!props.isAddLayer" class="user-asset">
          <i class="iconfont iconfont-rongliang" />
          <span>
            {{ store.state.active.userAssetSize?.useSize }}
            <span class="font-bold fs-16">/</span>
            {{ store.state.active.userAssetSize?.totalSize }}
          </span>
        </div>
      </div>
      <!-- 右侧列表 -->
      <div v-loading="state.loading" class="content">
        <div class="content-card">
          <div class="img-list flex flex-wrap">
            <div
              v-if="state.activeHeader === 1"
              class="upload-box"
              @click="(state.showUploadResouce = true), (state.visible = true)"
            >
              <img :src="state.uploadImg" alt="" />
              <span class="upload-text">上传本应用资产</span>
            </div>
            <ft-image
              v-for="item in state.menuData"
              :key="item"
              :class="[`img-item`, { active: state.chooseImg.id === item.id }]"
              :full-info="item"
              :is-add-dialog="true"
              :choose-i-d="state.chooseImg.id"
              :data="item"
              :resource-type="state.activeHeader"
              :url="getUrlKey(item)"
              :name="item.name || item.label"
              :file-name="item.fileName"
              :time="item.updatedTime"
              @click="handleChoose(item)"
              @dblclick="handleSetModel(item)"
              @handle-copy="handleChangeInfo(item, 'copy')"
              @handle-delete="handleChangeInfo(item, 'delete')"
              @handle-edit="handleSave"
            />
          </div>
        </div>
        <div class="flex flex-center page-num">
          共{{ state.pageQuery.pageTotal }}条
          <el-pagination
            background
            layout="prev, pager, next"
            :page-size="state.pageQuery.pageSize"
            :total="state.pageQuery.pageTotal"
            :current-page="state.pageQuery.current"
            @current-change="getAssetDetailList"
          />
        </div>
      </div>
    </div>
  </div>
  <uploadResouce
    v-if="state.showUploadResouce && state.visible"
    v-model="state.showUploadResouce"
    :form-info="formData"
    :resource-type="resourceType"
    @close="state.visible = false"
  />
</template>

<script setup>
import { onMounted, reactive, defineEmits, defineProps, watch, ref } from 'vue';
import {
  getAssetsGroup,
  getVisualAssetDetailList,
  getObjectSave,
  copyVisualAssetDetail,
  deleteVisualAssetDetail,
  updateVisualAssetsDetail
} from '@/api/asset';
import { getFileType } from '@/utils/file';
import { strToJson } from '@/utils/util';
import { acceptList, acceptName, systemResourceMap } from '@/option/config';
import uploadResouce from '@/components/resouceDialog/uploadResouce.vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useStore } from 'vuex';
import { getUsedSize } from '@/option/applicationConfig';

const emits = defineEmits(['update:modelValue', 'clsoe', 'change']);
const store = useStore();
const props = defineProps({
  modelValue: { type: String },
  // 0代表资源。1代表素材
  type: { type: Number, default: 1 },
  active: { type: String, default: '' },
  visible: { type: Boolean, default: false },
  accept: { type: [String, Array], default: () => [] },
  resourceType: { type: [String, Number], default: 0 },
  systemResouce: { type: Array, default: () => [2, 5] },
  isAddLayer: { type: Boolean, default: false }
});
const state = reactive({
  loading: true,
  chooseImg: '',
  search: null,
  time: 1,
  customResourceType: '',
  customResourceTypeList: [
    { label: '全部', value: '' },
    { label: '模型', value: 0 },
    { label: '图片', value: 1 },
    { label: '视频', value: 2 },
    { label: '贴图', value: 3 },
    { label: '矢量(GeoJson)', value: 4 },
    { label: '压缩包(Zip)', value: 5 }
  ],
  pageQuery: {
    pageSize: 11,
    current: 1,
    pageTotal: 1,
    pages: 1
  },
  acceptInfo: acceptList,
  visible: false,
  showUploadResouce: false,
  activeHeader: 0,
  headerData: [
    // 使用大屏的资产
    { id: 0, name: '系统资产', mode: 'systemCityGroups', base: '/city', list: [] },
    {
      id: 1,
      name: '我的',
      mode: 'cityGroups',
      list: [
        {
          id: -2,
          pid: 6, // 对应场景资产的groupId
          label: '全部',
          name: '全部',
          outsider: true
        }
      ]
    }
  ],
  resouceData: null,
  // 后续通过props
  accept: ['.png', '.jpg'],
  resourceType: 1,
  uploadImg:
    'data:image/png;base64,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',
  menuList: [],
  menuActive: null,
  menuItemActive: null,
  menuData: [],
  assetsGroupList: []
});
const formData = ref({
  groupId: null,
  groupList: []
});
const getUrlKey = (item) => {
  let key = '';
  let type = '';
  switch (getFileType(item.url)) {
    case 'zip':
      key = item.cover;
      break;
    case 'glb':
      key = item.img;
      type = item.url;
      break;
    case 'hdr':
      key = item.hdrPreviewImg || item.url;
      break;
    default:
      key = item.url;
      break;
  }
  if (!type) return key;
  return { key, type };
};
// 自定义显示组合
const getResourceList = (list) => {
  const { systemResouce } = props;
  const resList = typeof systemResouce === 'object' ? systemResouce : JSON.parse(systemResouce);
  resList.forEach((item) => {
    if (systemResourceMap[item]) {
      const { path, label, name, index = -1 } = systemResourceMap[item];
      if (index >= 0) {
        const data = list[name].list[index];
        const id = String(data.ids).replaceAll(',', '');
        state.headerData[0].list.push({
          id,
          name: data.name || data.label || label,
          list: data.list.map((listItem) => {
            return { ...listItem, groupId: listItem.id, id: `${id}-${listItem.id}`, path };
          }),
          ids: data.ids,
          path
        });
      }
    }
  });
  state.loading = false;
};
const getIconData = () => {
  if (state.headerData[0].list.length > 0) return false;
  return new Promise((resolve) => {
    // eslint-disable-next-line consistent-return
    getAssetsGroup().then((res) => {
      const { success, result } = res.data;
      if (!success) return false;
      // 系统资产分组列表赋值
      state.headerData.forEach((item, index) => {
        const { mode, name } = item;
        if (name === '系统资产') {
          getResourceList(result);
        } else if (result[mode].list.length > 0) {
          state.headerData[index].list = [
            ...result[mode].list,
            {
              id: -2,
              pid: 6, // 对应场景资产的groupId
              label: '未分组',
              name: '未分组',
              outsider: true
            }
          ];
        }
      });
      resolve();
    });
  });
};
// 获取图标资源
// const getIconData = async () => {
//   state.headerData = await getAssetsGroup().then((res) => {
//     const { success, result } = res.data;
//     if (!success) return false;
//     // 系统资产分组列表赋值
//     state.headerData.forEach((item, index) => {
//       const { mode, name } = item;
//       if (name === '系统资产') {
//         getResourceList(result);
//         console.log(
//           '%c [ result ]-262',
//           'font-size:13px; background:#3599f8; color:#79ddff;',
//           result
//         );
//       } else if (result[mode].list.length > 0) {
//         state.headerData[index].list = [
//           ...result[mode].list,
//           {
//             id: -2,
//             pid: 6, // 对应场景资产的groupId
//             label: '未分组',
//             name: '未分组',
//             outsider: true
//           }
//         ];
//       }
//     });
//     return state.headerData;
//   });
// };

const getParamsAndBase = (current, type) => {
  const resourceType = Number(type);
  const size = state.pageQuery.pageSize;
  let params = {
    size,
    current,
    // 文件类型 1.个人大屏文件，2.个人页面资产，3.个人场景资产，4.城市编辑器资产
    fileType: '4',
    groupId: [0, 4].includes(resourceType) ? state.menuActive.id || -2 : state.menuActive || -2,
    // 时间排序方式： 1.按修改时间倒序排序 2.按新增时间倒序排序D
    time: state.time,
    name: state.search
  };
  let base = '/minio';
  if (state.menuItemActive.name === 'HDR资源库' && state.menuItemActive.ids) {
    params = {
      size,
      current,
      groupIds: state.menuItemActive.ids
    };
    base = '/assets/others';
  } else if (state.menuItemActive.label === '图标' && state.menuItemActive.ids) {
    params = {
      size,
      current,
      groupIds: state.menuItemActive.ids
    };
    base = '/scene/publicResource';
  } else if (!state.activeHeader) {
    params =
      state.headerData[0].base === '/scene'
        ? {
            size,
            current,
            groupIds: state.menuActive.ids || state.menuActive.id || state.menuActive
          }
        : {
            size,
            current,
            groupIds: [state.menuActive.ids || state.menuActive.id || state.menuActive || -2]
          };
    base = `${state.headerData[0].base}/publicResource`;
  } else if (state.activeHeader === 1) {
    params = {
      ...params,
      resourceType: state.customResourceType
    };
  }
  return { params, base };
};
/**
 * @method 获取右侧资源列表
 * 区分系统资产、城市资产、其他资产
 * 后期考虑是否将以上不同接口整合为一个接口 降低复杂度
 */
const getAssetDetailList = (current = 1) => {
  const { resourceType } = props;
  let { params, base } = getParamsAndBase(current, resourceType);
  if (state.menuItemActive.path) {
    base = state.menuItemActive.path;
    params = {
      size: state.pageQuery.pageSize,
      current,
      fileType: '4',
      // 时间排序方式： 1.按修改时间倒序排序 2.按新增时间倒序排序D
      time: state.time,
      name: state.search
    };
    if (state.menuItemActive.ids)
      params = {
        ...params,
        groupIds: state.menuItemActive.ids
      };
    else
      params = {
        ...params,
        groupId: state.menuItemActive.groupId,
        groupIds: [state.menuItemActive.groupId]
      };
  }

  state.menuData = [];
  state.pageQuery.current = current;
  getVisualAssetDetailList(params, base)
    .then((res) => {
      const { success, result } = res.data;
      if (!success) return;
      state.menuData = result.records;
      state.menuData = result.records;
      state.pageQuery.pageTotal = result.total;
      state.pageQuery.pages = result.pages;
    })
    .catch((res) => {
      console.log('%c [ res ]-163', 'font-size:13px; background:#8e1053; color:#d25497;', res);
    });
};
const handleClickMenu = (item) => {
  const { resourceType } = props;
  if (Number(resourceType) === 0 || Number(resourceType) === 4) {
    if (state.menuActive?.id === item.id) return;
    state.menuActive = item;
  } else {
    if (state.menuActive === item.id) return;
    state.menuActive = item.id;
  }
  state.menuItemActive = item;
  formData.value.groupId = item.ids || item.id;
  formData.value.groupList = state.headerData[state.activeHeader].list.map((key) => {
    return { label: key.name, value: key.id };
  });
  state.pageQuery.current = 1;
  getAssetDetailList();
};
const handleChangeTab = (item) => {
  state.activeHeader = item.id;
  state.pageQuery.pageSize = item.id === 0 ? 18 : 17;
  state.search = '';
  state.time = 1;
  state.customResourceType = '';
  handleClickMenu(item.list[0]);
};
// 关闭
const handleClose = () => {
  emits('close');
};
// 图片选择
const handleChoose = (res) => {
  state.chooseImg = res;
};
const setEmit = (params) => {
  store.commit('updateActiveField', {
    fields: ['uploadUpdate'],
    values: [{ ...params }]
  });
  emits('update:modelValue', props.resourceType === 5 ? params.cover : params.url);
  // 返回所选全部结果
  if (state.chooseImg) {
    emits('change', params);
  }
  handleClose();
};

const handleChangeInfo = (item, type) => {
  ElMessageBox.confirm(`确认${type === 'copy' ? '复制' : '删除'}？`, '提示', {
    cancelButtonText: '返回',
    confirmButtonText: '确定',
    type: 'warning'
  })
    .then(() => {
      const operation = type === 'copy' ? copyVisualAssetDetail : deleteVisualAssetDetail;
      operation({ id: item.id || '' })
        .then((res) => {
          if (res?.data.success) {
            ElMessage.success('操作成功');
            getAssetDetailList();
            getUsedSize().then((assetData) => {
              store.commit('updateActiveField', {
                fields: ['userAssetSize'],
                values: [{ useSize: assetData.useSize, totalSize: assetData.totalSize }]
              });
            });
          } else {
            ElMessage.error(res?.data?.message || '操作失败');
          }
        })
        .catch((error) => {
          console.error('操作失败:', error);
          ElMessage.error('操作过程中发生错误，请稍后重试');
        });
    })
    .catch(() => {});
};

const handleSave = ({ id, name }) => {
  const formdata = new FormData();
  formdata.append('id', id);
  formdata.append('name', name);
  formdata.append('applicationCode', 'City');
  formdata.append('groupId', state.chooseImg.groupId);
  updateVisualAssetsDetail(formdata)
    .then((res) => {
      if (res?.data.success) {
        ElMessage.success('修改成功');
        getAssetDetailList();
      } else {
        ElMessage.error(res?.data?.message || '修改失败');
      }
    })
    .catch((error) => {
      console.error('修改失败:', error);
      ElMessage.error('修改过程中发生错误，请稍后重试');
    })
    .catch(() => {});
};

const objectSave = (saveParams, item) => {
  getObjectSave(saveParams)
    .then((res) => {
      const { code, result, message } = res.data;
      if (code !== 200) {
        ElMessage.error(message);
        return false;
      }
      const order = { right: 0, left: 1, bottom: 2, top: 3, front: 4, back: 5 };
      const params = { ...item, cover: '', coverName: item.name || item.label, ...result };
      if (result.other) {
        const dropList = strToJson(result.other);
        const dropListOrder = dropList.sort((a, b) => {
          const aOrder = order[a.split('/').pop().split('.')[0]];
          const bOrder = order[b.split('/').pop().split('.')[0]];
          return aOrder - bOrder;
        });
        params.dropList = dropListOrder;
        params.cover = String(params.dropList[0]);
      }

      return params;
    })
    .then((res) => {
      setEmit(res);
    });
};
// 双击确认--将资源复制
const handleSetModel = (item) => {
  try {
    if (props.accept.toString().indexOf(getFileType(item.url)) >= 0) {
      let type = acceptName[item.resourceType];
      if (state.activeHeader === 0) {
        Object.values(acceptList).forEach((key, idx) => {
          if (key.includes(`.${getFileType(item.url)}`)) {
            type = acceptName[idx];
          }
        });
      }
      const saveParams = {
        cityId: store.state.active.sceneId,
        type,
        name: item.name || item.label,
        assetType: state.activeHeader ? 2 : 1,
        assetId: item.id,
        url: item.url
      };
      objectSave(saveParams, item);
    } else {
      ElMessage.error('文件格式错误');
    }
  } catch (error) {
    ElMessage.error('操作失败');
  }
};
watch(
  () => state.showUploadResouce,
  () => {
    getAssetDetailList();
  }
);
watch(
  () => props.active,
  (n) => {
    if (!n) return;
    state.loading = true;
    state.resourceType = n.resourceType;
    state.headerData[0].list = [];
    if (n.mode) state.headerData[0].mode = n.mode;
    if (n.base) state.headerData[0].base = n.base;
    state.accept = n.accept.toString();
    state.headerData[0].type = n.type ?? null;
    state.headerData[1].resourceType = n.resourceType ?? null;
    getIconData().then(() => {
      if (state.headerData[0].list.length > 0) handleChangeTab(state.headerData[0]);
    });
  }
);
onMounted(() => {
  getIconData().then(() => {
    if (state.headerData[0].list.length > 0) handleChangeTab(state.headerData[0]);
  });
  getUsedSize().then((res) => {
    store.commit('updateActiveField', {
      fields: ['userAssetSize'],
      values: [{ useSize: res.useSize, totalSize: res.totalSize }]
    });
  });
});
</script>

<style lang="scss" scoped>
.resouce-container {
  width: 100%;
  height: 100%;
}
.header {
  height: 36px;
  line-height: 40px;
  position: relative;
  &::after {
    content: '';
    width: 100%;
    height: 1px;
    background: rgba(255, 255, 255, 0.4) !important;
    position: absolute;
    top: calc(100% - 1px) !important;
    left: 0;
  }
  &-item {
    font-size: 14px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.4) !important;
    text-align: center;
    padding: 0 20px !important;
    width: 101px;
    cursor: pointer;
    &.active {
      color: var(--ft-color-white) !important;
      background: rgba(80, 84, 99, 0.8) !important;
      position: relative;
      &::after {
        content: '';
        width: 100%;
        height: 1px;
        background: rgb(126, 73, 240) !important;
        position: absolute;
        top: calc(100% - 2px) !important;
        left: 0;
        z-index: 1;
      }
    }
  }
  .tools {
    margin-left: auto;
    margin-right: 20px;
    :deep(.el-input) {
      width: 160px;
      height: 26px;
      box-sizing: border-box;
      .el-input__inner::placeholder {
        font-size: 12px;
      }
    }
  }
}
.resouce-body {
  height: calc(100% - 36px);
  box-sizing: border-box;
  //padding-top: 4px;
  // background: #181a24;
  // padding: 10px 0;
  .menu-background-asset {
    width: 150px;
    height: 100%;
    .iconfont-rongliang {
      font-size: 14px;
      margin-right: 2px;
    }
    .user-asset {
      text-align: center;
      font-size: 12px;
      line-height: 34px;
    }
    .menu-is-add-layer {
      width: 140px;
      height: 100%;
    }
  }
  .menu {
    width: 140px;
    height: calc(100% - 36px);
    overflow: auto;
    // text-align: center;
    border-right: 1px solid rgba(255, 255, 255, 0.4);
    &-list {
      min-height: 35px;
      height: fit-content;
      line-height: 35px;
      font-size: 14px;
      // overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: rgba(255, 255, 255, 0.4);
      background: none;
      text-align: left;
      cursor: pointer;
      .menu-label {
        padding: 0 12px !important;
        &:hover {
          color: var(--ft-color-white);
        }
      }

      &.active .menu-label {
        color: var(--ft-color-white);
        background: var(--system-linear-color);
      }
    }
    .subMenu-list {
      padding-left: 24px;
      &.active {
        color: var(--ft-color-white);
        background: var(--system-linear-color);
      }
    }
  }
  .content {
    width: calc(100% - 96px);
    // background: #181a24;
    .content-card {
      height: calc(100% - 40px);
      overflow: auto;
      padding-left: 20px;
      box-sizing: border-box;
      // display: flex;
      // justify-content: center;
    }
    .page-num {
      padding: 2px 0;
    }
    .img-list {
      // height: 100%;
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      justify-content: flex-start;
      flex-wrap: wrap;
      align-content: flex-start;
    }
    .upload-box {
      margin: 7px 8px;
      // width: 140px;
      // height: 98px;
      width: 180px;
      height: 157px;
      border-radius: 4px;
      position: relative;
      background-color: #4b4d58 !important;
      overflow: hidden;
      cursor: pointer;
      line-height: 0;
      img {
        width: 100%;
        height: 100%;
        background: var(--ft-color-black);
        object-fit: contain;
      }
      .upload-text {
        position: absolute;
        color: #b4b7c1;
        width: 100%;
        text-align: center;
        // top: 80px;
        bottom: 25%;
        left: 0;
        font-size: 14px;
        z-index: 1;
      }
    }
    .img-item {
      // width: 160px;
      // height: 98px;
      width: 180px;
      height: 157px;
      margin: 7px 8px;
      cursor: pointer;
      box-sizing: border-box;
      position: relative;
      border-radius: 6px;
      overflow: hidden;
      &.active {
        border: 1px solid #642cff;
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .tip-img {
        position: absolute;
        right: 5px;
        top: 5px;
        width: 20px;
        height: 20px;
        z-index: 5;
        font-size: 20px;
        background-size: contain;
        &.iconfont {
          background: var(--system-linear-color);
          background-clip: text;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
        }
      }
    }
  }
}
</style>
