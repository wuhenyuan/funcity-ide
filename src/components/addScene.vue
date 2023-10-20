<!--
 * @Author: Su
 * @Date: 2023-10-16 18:44:19
 * @LastEditTime: 2023-10-16 21:48:36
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
        <el-input v-model="sceneModel.sceneName" placeholder="请输入场景名称"></el-input>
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
import { cloneDeep } from 'lodash';
import { reactive, ref, defineEmits } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { getDateObj } from '@/utils/util';

const sceneForm = ref(null);
// 对接后台后删除
const store = useStore();
const emits = defineEmits(['close']);
const router = useRouter();
const sceneModel = reactive({
  sceneName: null
});
const rules = {
  isRequired: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('不能为空'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};
const handleClose = () => {
  sceneModel.sceneName = null;
  emits('close', false);
};
const handleSubmit = () => {
  sceneForm.value.validate((flag) => {
    if (!flag) return;
    emits('close', false);
    const list = cloneDeep(store.state.active.displayList);
    const buildId = Number(list.pop().id) + 1;
    const { y, m, d, h, mm, s } = getDateObj();
    store.commit('updateActiveField', {
      fields: ['activeOption'],
      values: [
        {
          id: buildId,
          name: sceneModel.sceneName,
          size: '',
          createdBy: 'su',
          status: 0, // 0 未发布 1 已发布
          createdTime: `${y}-${m}-${d} ${h}:${mm}:${s}`,
          updatedTime: '',
          lastTime: '',
          useTime: `${y}-${m}-${d} ${h}:${mm}:${s}`,
          detail: ''
        }
      ]
    });
    router.push({ path: `/build/${buildId}` });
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
