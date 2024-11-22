<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <ft-collapse-item name="参数设置" title="参数设置">
      <template v-if="state.data.dataType === 'rain'">
        <ft-collapse-item title="降水点" switchShow>
          <el-form-item label="X">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.position[0]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            />
          </el-form-item>
          <el-form-item label="Y">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.position[1]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            ></ft-input>
          </el-form-item>
          <el-form-item label="Z">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.position[2]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            />
          </el-form-item>
        </ft-collapse-item>
        <el-form-item label="范围">
          <ft-slider-input
            :min="0"
            :max="100"
            :step="1"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.area"
            @change="handleChange('area', state.data.rightSideOptions.area, _)"
          />
        </el-form-item>
        <el-form-item label="雨量">
          <ft-slider-input
            :min="0"
            :max="50000"
            :step="1"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.count"
            @change="handleChange('count', state.data.rightSideOptions.count, _)"
          />
        </el-form-item>
        <el-form-item label="速度">
          <ft-slider-input
            :min="0"
            :max="1"
            :step="0.01"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.speed"
            @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
          />
        </el-form-item>
        <el-form-item label="雨滴长度">
          <ft-slider-input
            :min="0"
            :max="1"
            :step="0.01"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.height"
            @change="handleChange('height', state.data.rightSideOptions.height, _)"
          />
        </el-form-item>
        <el-form-item label="雨滴宽度">
          <ft-slider-input
            :min="0"
            :max="1"
            :step="0.01"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.width"
            @change="handleChange('width', state.data.rightSideOptions.width, _)"
          />
        </el-form-item>
        <el-form-item label="闪电">
          <el-switch
            v-model="state.data.rightSideOptions.isThunder"
            @change="handleChange('isThunder', state.data.rightSideOptions.isThunder, _)"
          />
        </el-form-item>
      </template>
      <template v-if="state.data.dataType === 'snow'">
        <ft-collapse-item title="降雪点" switchShow>
          <el-form-item label="X">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.position[0]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            />
          </el-form-item>
          <el-form-item label="Y">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.position[1]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            ></ft-input>
          </el-form-item>
          <el-form-item label="Z">
            <ft-input
              type="number"
              :step="0.1"
              v-model="state.data.rightSideOptions.position[2]"
              @change="handleChange('position', state.data.rightSideOptions.position, _)"
            />
          </el-form-item>
        </ft-collapse-item>
        <el-form-item label="范围">
          <ft-slider-input
            :min="0"
            :max="100"
            :step="1"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.area"
            @change="handleChange('area', state.data.rightSideOptions.area, _)"
          />
        </el-form-item>
        <el-form-item label="雪量">
          <ft-slider-input
            :min="100"
            :max="50000"
            :step="1"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.count"
            @change="handleChange('count', state.data.rightSideOptions.count, _)"
          />
        </el-form-item>
        <el-form-item label="速度">
          <ft-slider-input
            :min="0"
            :max="1"
            :step="0.01"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.speed"
            @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
          />
        </el-form-item>
        <el-form-item label="雪花尺寸">
          <ft-slider-input
            :min="0"
            :max="25"
            :step="1"
            type="input"
            showInput
            v-model="state.data.rightSideOptions.size"
            @change="handleChange('size', state.data.rightSideOptions.size, _)"
          />
        </el-form-item>
        <el-form-item label="随视图缩放">
          <el-checkbox
            v-model="state.data.rightSideOptions.fitView"
            @change="handleChange('fitView', state.data.rightSideOptions.fitView, _)"
          ></el-checkbox>
        </el-form-item>
      </template>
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
