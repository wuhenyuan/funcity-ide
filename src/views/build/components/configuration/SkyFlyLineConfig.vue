<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="基础设置" name="基础设置">
      <el-collapse-item name="中心点" title="中心点">
        <el-form-item label="X">
          <ft-input
            v-model="state.data.rightSideOptions.center.x"
            type="number"
            :min="-180"
            @change="handleChange('center', state.data.rightSideOptions, _)"
          />
        </el-form-item>
        <el-form-item label="Y">
          <ft-input
            v-model="state.data.rightSideOptions.center.y"
            type="number"
            :max="180"
            @change="handleChange('center', state.data.rightSideOptions, _)"
          />
        </el-form-item>
        <el-form-item label="Z">
          <ft-input
            v-model="state.data.rightSideOptions.center.z"
            type="number"
            @change="handleChange('center', state.data.rightSideOptions, _)"
          />
        </el-form-item>
      </el-collapse-item>

      <el-form-item label="特效贴图">
        <div class="upload-box">
          <ft-upload
            v-model="state.data.rightSideOptions.imgurl"
            :multiple="false"
            :accept="['.jpg', '.jpeg', '.png']"
            :showFileList="true"
            :resouceUpload="true"
            resourceType="1"
            systemResouce="[2,5]"
            @change="handleChange('imgurl', state.data.rightSideOptions, _)"
          />
        </div>
      </el-form-item>
      <el-form-item label="水平范围">
        <ft-slider-input
          v-model="state.data.rightSideOptions.range"
          :min="0"
          :max="300"
          :showInput="true"
          @change="handleChange('range', state.data.rightSideOptions, _)"
        />
      </el-form-item>
      <el-form-item label="垂直范围">
        <ft-slider-input
          v-model="state.data.rightSideOptions.heightRange"
          :min="0"
          :max="100"
          :step="1"
          :showInput="true"
          @change="handleChange('speed', state.data.rightSideOptions, _)"
        />
      </el-form-item>
      <el-form-item label="密度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.count"
          :min="0"
          :max="1000"
          :step="10"
          :showInput="true"
          @change="handleChange('count', state.data.rightSideOptions, _)"
        />
      </el-form-item>
      <el-form-item label="速度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.speed"
          :min="0"
          :max="1"
          :step="0.01"
          :showInput="true"
          @change="handleChange('speed', state.data.rightSideOptions, _)"
        />
      </el-form-item>
      <el-form-item label="线大小">
        <ft-slider-input
          v-model="state.data.rightSideOptions.size"
          :min="0"
          :max="10"
          :step="0.1"
          :showInput="true"
          @change="handleChange('speed', state.data.rightSideOptions, _)"
        />
      </el-form-item>

      <el-form-item label="线长度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.lineLength"
          :min="0"
          :max="100"
          :showInput="true"
          @change="handleChange('size', state.data.rightSideOptions, _)"
        />
      </el-form-item>
    </el-collapse-item>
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
