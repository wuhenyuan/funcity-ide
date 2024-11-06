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
    title="新建场景"
    width="30%"
    destroy-on-close
    center
    @close="handleClose"
    :close-on-click-modal="false"
  >
    <el-form-item label="场景名称：">
      <el-input
        v-model="sceneModel.sceneName"
        placeholder="请输入场景名称"
        @keyup.enter="handleSubmit"
      ></el-input>
    </el-form-item>
    <el-form-item label="场景分组：">
      <ft-select
        placeholder="请选择场景分组"
        :dic="sceneModel.groupList"
        v-model="sceneModel.groupId"
      ></ft-select>
    </el-form-item>
    <el-form-item>
      <div class="scene-footer flex flex-center">
        <el-button class="purple" @click="handleClose">取消</el-button>
        <el-button class="purple" @click="handleSubmit">提交</el-button>
      </div>
    </el-form-item>
  </el-dialog>
</template>

<script setup>
// import { cloneDeep } from 'lodash';
import { reactive, defineEmits, onMounted, watch, defineProps } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { formatDate } from '@/utils/util';
import { cityScenesAdd, cityLayersinit } from '@/api/display';
import { getActive } from '@/utils/auth';
import { ElMessage } from 'element-plus';
import { cityData } from '@/config/funcity';
import { roleEquitiesMessage } from '@/option/applicationConfig';

// 对接后台后删除
const store = useStore();
const props = defineProps({
  page: {
    type: Object,
    default: () => {}
  }
});
const emits = defineEmits(['close']);
const router = useRouter();
const sceneModel = reactive({
  sceneName: '未命名',
  groupId: '',
  groupList: [
    { label: '全部场景', value: -2 },
    { label: '未分组', value: 0 }
  ]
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
};
const handleSubmit = () => {
  if (!sceneModel.sceneName) {
    ElMessage.warning('请输入场景名称!');
    return;
  }
  const userInfo = getActive('userInfo');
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
    cityLayersinit(id, cityData).then((params) => {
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
