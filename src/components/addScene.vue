<!--
 * @Author: Su
 * @Date: 2023-10-16 18:44:19
 * @LastEditTime: 2023-11-22 12:02:52
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\addScene.vue
-->
<template>
  <el-dialog
    custom-class="add-screen-dialog"
    title="新建场景"
    width="30%"
    destroy-on-close
    center
    @close="handleClose"
    :close-on-click-modal="false"
  >
    <el-form-item label="场景名称">
      <el-input
        v-model="sceneModel.sceneName"
        placeholder="请输入场景名称"
        @keyup.enter="handleSubmit"
      ></el-input>
    </el-form-item>
    <el-form-item>
      <div class="scene-footer flex flex-center">
        <el-button type="purple" @click="handleClose">取消</el-button>
        <el-button type="purple" @click="handleSubmit">提交</el-button>
      </div>
    </el-form-item>
  </el-dialog>
</template>

<script setup>
// import { cloneDeep } from 'lodash';
import { reactive, defineEmits } from 'vue';
import { useRouter } from 'vue-router';
// import { useStore } from 'vuex';
import { getDateObj } from '@/utils/util';
import { cityScenesAdd, cityLayersinit } from '@/api/display';
import { getActive } from '@/utils/auth';
import { ElMessage } from 'element-plus';
import { cityData1 } from '@/config/funcity';

// 对接后台后删除
// const store = useStore();
const emits = defineEmits(['close']);
const router = useRouter();
const sceneModel = reactive({
  sceneName: '未命名'
});

const handleClose = () => {
  sceneModel.sceneName = '未命名';
  emits('close', false);
};
const handleSubmit = () => {
  if (!sceneModel.sceneName) {
    ElMessage.warning('请输入场景名称!');
    return;
  }
  const { y, m, d, h, mm, s } = getDateObj();
  const userInfo = getActive('userInfo');
  cityScenesAdd({
    config: '',
    versionCode: '',
    versionDesc: '',
    userId: userInfo.id,
    status: 0,
    name: sceneModel.sceneName,
    createdBy: '',
    createdTime: `${y}-${m}-${d} ${h}:${mm}:${s}`,
    updatedBy: userInfo.userName,
    updatedTime: `${y}-${m}-${d} ${h}:${mm}:${s}`
  })
    .then((res) => {
      if (res.data.code !== 200) return;
      emits('close', false);
      // 新建场景-发送默认场景数据
      const { id } = res.data.result;
      cityLayersinit(id, cityData1).then((params) => {
        if (params.data.code === 200) {
          router.push({ path: `/mapCityBuild/${res.data.result.id}` });
        }
      });
      //
    })
    .catch(() => {
      ElMessage.error('新建场景失败!');
    });
};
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
