<!--
 * @Author: Su
 * @Date: 2023-10-16 18:44:19
 * @LastEditTime: 2023-10-25 14:38:44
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
    <el-form ref="sceneForm" :model="sceneModel" :rules="rules">
      <el-form-item label="场景名称" :rules="rules.isRequired">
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
    </el-form>
  </el-dialog>
</template>

<script setup>
// import { cloneDeep } from 'lodash';
import { reactive, ref, defineEmits } from 'vue';
import { useRouter } from 'vue-router';
// import { useStore } from 'vuex';
import { getDateObj } from '@/utils/util';
import { cityScenesAdd } from '@/api/display';
import { getActive } from '@/utils/auth';
import { ElMessage } from 'element-plus';
import { rules } from '@/option/layerConfig';

const sceneForm = ref(null);
// 对接后台后删除
// const store = useStore();
const emits = defineEmits(['close']);
const router = useRouter();
const sceneModel = reactive({
  sceneName: null
});

const handleClose = () => {
  sceneModel.sceneName = null;
  emits('close', false);
};
const handleSubmit = () => {
  const { y, m, d, h, mm, s } = getDateObj();
  const userInfo = getActive('userInfo');
  if (!sceneModel.sceneName) {
    ElMessage.warning('请输入场景名称!');
    return;
  }
  cityScenesAdd({
    config: '',
    versionCode: '',
    versionDesc: '',
    userId: 0,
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
      router.push({ path: `/build/${res.data.result.id}` });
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
