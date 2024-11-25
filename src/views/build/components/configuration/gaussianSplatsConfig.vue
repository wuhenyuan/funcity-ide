<!--
 * @Date: 2024-11-20 15:29:37
 * @LastEditors: su su@frontop.cn
 * @LastEditTime: 2024-11-25 16:29:06
 * @FilePath: \funcity-ide\src\views\build\components\configuration\gaussianSplatsConfig.vue
 * @des
-->
<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <ft-collapse-item name="参数设置" title="参数设置">
      <div class="second_collapse">
        <ft-collapse-item title="轴旋转" switchShow>
          <el-form-item
            :label="state.positonLabel[i]"
            v-for="(key, i) in state.data.rightSideOptions.rotation"
            :key="i"
          >
            <ft-slider-input
              :min="-360"
              :max="360"
              :step="1"
              type="input"
              showInput
              v-model="state.data.rightSideOptions.rotation[i]"
              @change="handleChange('rotation', state.data.rightSideOptions.rotation)"
            />
          </el-form-item>
        </ft-collapse-item>
        <ft-collapse-item name="缩放" title="缩放">
          <el-form-item
            :label="state.positonLabel[i]"
            v-for="(key, i) in state.data.rightSideOptions.scale"
            :key="i"
          >
            <ft-input
              :step="0.1"
              type="number"
              showInput
              v-model="state.data.rightSideOptions.scale[i]"
              @change="handleChange('scale', state.data.rightSideOptions.scale)"
            />
          </el-form-item>
        </ft-collapse-item>
        <ft-collapse-item name="定位" title="定位">
          <el-form-item
            :label="state.positonLabel[i]"
            v-for="(key, i) in state.data.rightSideOptions.position"
            :key="i"
          >
            <ft-input
              :step="0.1"
              type="number"
              showInput
              v-model="state.data.rightSideOptions.position[i]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            />
          </el-form-item>
        </ft-collapse-item>
        <ft-collapse-item title="物体旋转" switchShow>
          <el-form-item
            :label="state.positonLabel[i]"
            v-for="(key, i) in state.data.rightSideOptions.quaternion"
            :key="i"
          >
            <ft-slider-input
              :min="-360"
              :max="360"
              :step="1"
              type="input"
              showInput
              v-model="state.data.rightSideOptions.quaternion[i]"
              @change="handleChange('quaternion', state.data.rightSideOptions.quaternion, _)"
            />
          </el-form-item>
        </ft-collapse-item>
      </div>
    </ft-collapse-item>
  </el-collapse>
</template>
<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  },
  config: {
    type: Object,
    required: true
  }
});
const state = reactive({ ...props.modelValue });

const emits = defineEmits(['change', 'update:modelValue']);

const handleChange = (key, value) => {
  emits('change', key, value);
};

watch(
  () => props.modelValue,
  (val) => {
    state.data = { ...val.data };
  },
  { deep: true }
);
</script>

<style></style>
