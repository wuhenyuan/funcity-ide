<!--
 * @Author: Su
 * @Date: 2023-10-16 18:44:19
 * @LastEditTime: 2024-02-22 14:34:29
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\addScene.vue
-->
<template>
  <el-dialog
    class="scene-dialog"
    :title="sceneModel.isEdit ? '编辑场景' : '新建场景'"
    width="30%"
    destroy-on-close
    center
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-form ref="sceneDialog" class="sceneForm">
      <el-form-item label="场景名称：">
        <el-input
          v-model="sceneModel.sceneName"
          autofocus
          placeholder="请输入场景名称"
          @keyup.enter="handleSubmit"
        ></el-input>
      </el-form-item>
      <el-form-item label="场景分组：">
        <ft-select
          v-model="sceneModel.groupId"
          placeholder="请选择场景分组"
          :dic="sceneModel.groupList"
        ></ft-select>
      </el-form-item>
      <el-form-item>
        <div class="scene-footer flex flex-center">
          <el-button class="purple" @click="handleClose">取消</el-button>
          <el-button class="purple" @click="handleSubmit">提交</el-button>
        </div>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script setup>
import { reactive, defineEmits, onMounted, watch, defineProps, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { formatDate } from '@/utils/util';
import { cityScenesAdd, cityLayersinit, cityScenesEdit } from '@/api/display';
import { getActive } from '@/utils/auth';
import { ElMessage } from 'element-plus';
import { cityData, v3CityData } from '@/config/funcity';
import { roleEquitiesMessage } from '@/option/applicationConfig';

const VITE_APP_CITY_VERSION = getEnv('VITE_APP_CITY_VERSION');

// 对接后台后删除
const store = useStore();
const props = defineProps({
  page: {
    type: Object,
    default: () => {}
  },
  data: {
    type: Object,
    default: () => {}
  }
});
const sceneDialog = ref(null);
const emits = defineEmits(['close', 'update']);
const router = useRouter();
const sceneModel = reactive({
  sceneName: '未命名',
  groupId: -2,
  groupList: [
    { label: '全部场景', value: -2 },
    { label: '未分组', value: 0 }
  ],
  isEdit: false
});
const waterMarkInfo = {
  show: true,
  fontStyle: 'normal', // 斜体
  fontWeight: 'normal', // 加粗
  width: 400,
  height: 200,
  rotate: -30,
  contentType: 'text',
  content: 'Frontop凡拓数创',
  globalAlpha: 0.2, // 透明度
  textType: 'fill',
  lineHeight: 30,
  fontSize: '30px',
  fontFamily: 'sans-serif',
  fontColor: '#646464',
  textAlign: 'center'
};
const handleClose = () => {
  sceneModel.sceneName = '未命名';
  emits('close', false);
  sceneModel.isEdit = false;
};
// eslint-disable-next-line sonarjs/cognitive-complexity
const handleSubmit = () => {
  if (!sceneModel.sceneName) {
    ElMessage.warning('请输入场景名称!');
  } else if (sceneModel.sceneName.length > 20) {
    ElMessage.warning('场景名称不能超过20个字符!');
  }
  const userInfo = getActive('userInfo');
  if (sceneModel.isEdit) {
    cityScenesEdit({
      id: props.data.id,
      name: sceneModel.sceneName,
      updatedTime: formatDate(),
      groupId: sceneModel.groupId,
      stateId: 0
    }).then((res) => {
      if (res.data.code === 200) {
        ElMessage.success(res.data.message);
        emits('update');
        emits('close');
      }
    });
    sceneModel.isEdit = false;
    return;
  }
  const { cityScenesNum } = store.state.active.infoByApplication;
  const { total } = props.page;
  if (cityScenesNum <= total) {
    roleEquitiesMessage({
      msg: `当前该用户【${userInfo.userName}】已无创建City次数！`,
      btn: '立即升级',
      cancelBtn: '取消'
    });
    handleClose();
    return;
  }
  cityScenesAdd({
    applicationCode: 'City',
    config: '',
    versionCode: '',
    versionDesc: '',
    userId: userInfo.id,
    status: 0,
    name: sceneModel.sceneName,
    createdBy: '',
    createdTime: formatDate(),
    updatedBy: userInfo.userName,
    updatedTime: formatDate(),
    groupId: sceneModel.groupId,
    autoSavePic: true,
    viewSaving: true,
    waterMark: JSON.stringify(waterMarkInfo)
  }).then((res) => {
    if (res.data.code === 985) {
      roleEquitiesMessage({
        msg: `${res.data.message}`,
        btn: '立即升级',
        cancelBtn: '取消'
      });
    }
    emits('close', false);
    if (res.data.code !== 200) return;
    // 新建场景-发送默认场景数据
    const { id } = res.data.result;
    const data = VITE_APP_CITY_VERSION === '3.0' ? v3CityData : cityData;
    cityLayersinit(id, data).then((params) => {
      if (params.data.code === 200) {
        router.push({ path: `/cityBuild/${res.data.result.id}` });
      }
    });
  });
};
watch(
  () => store.state.active.groupList,
  (n) => {
    sceneModel.groupList = n.map((item) => {
      return {
        ...item,
        label: item.name,
        value: item.id
      };
    });
    sceneModel.groupList.unshift(
      {
        label: '全部场景',
        value: -2
      },
      { label: '未分组', value: 0 }
    );
  }
);
watch(
  () => props.data,
  (n) => {
    if (n && n.name) {
      sceneModel.sceneName = n.name;
      sceneModel.groupId = n.groupId;
      sceneModel.isEdit = true;
    } else {
      sceneModel.isEdit = false;
      sceneModel.sceneName = '';
      sceneModel.groupId = -2;
    }
  }
);
onMounted(() => {});
</script>

<style lang="scss" scoped>
@import './layer/scss/index.scss';

.scene-footer {
  text-align: right;
  width: 100%;
}
:deep(.el-button) {
  border-radius: 4px;
  padding: 4px 20px;
}
</style>
