<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="基础设置" name="基础设置">
      <el-form-item label="发射器形状">
        <ft-select
          v-model="state.data.rightSideOptions.type"
          :dic="emitterShape"
          @change="handleChange('type', state.data.rightSideOptions)"
        ></ft-select>
      </el-form-item>
      <el-form-item label="宽高" v-if="state.data.rightSideOptions.type === 'BOX'">
        <div class="flex">
          <ft-input
            type="number"
            :controls="true"
            :min="0"
            v-model="state.data.rightSideOptions.positionSpread[0]"
            @change="handleChange('positionSpread', state.data.rightSideOptions)"
          />
          <span class="item-label">×</span>
          <ft-input
            type="number"
            :controls="true"
            :min="0"
            v-model="state.data.rightSideOptions.positionSpread[1]"
            @change="handleChange('positionSpread', state.data.rightSideOptions)"
          />
        </div>
      </el-form-item>
      <el-form-item label="半径" v-else>
        <ft-input
          type="number"
          :controls="true"
          :min="0"
          :step="1"
          v-model="state.data.rightSideOptions.radius"
          @change="handleChange('radius', state.data.rightSideOptions)"
        />
      </el-form-item>
      <el-collapse-item title="中心点" name="中心点">
        <el-form-item label="X">
          <ft-input
            type="number"
            :min="-180"
            :max="180"
            v-model="state.data.rightSideOptions.particlePosition[0]"
            @change="handleChange('particlePosition', state.data.rightSideOptions)"
          />
        </el-form-item>
        <el-form-item label="Y">
          <ft-input
            type="number"
            :min="-180"
            :max="180"
            v-model="state.data.rightSideOptions.particlePosition[1]"
            @change="handleChange('particlePosition', state.data.rightSideOptions)"
          />
        </el-form-item>
        <el-form-item label="Z">
          <ft-input
            type="number"
            v-model="state.data.rightSideOptions.particlePosition[2]"
            @change="handleChange('particlePosition', state.data.rightSideOptions)"
          />
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item title="旋转" name="旋转">
        <el-form-item label="X">
          <ft-slider-input
            type="number"
            :min="-180"
            :max="180"
            :step="1"
            showInput
            v-model="state.data.rightSideOptions.particleRotation[0]"
            @change="handleChange('particleRotation', state.data.rightSideOptions)"
          />
        </el-form-item>
        <el-form-item label="Y">
          <ft-slider-input
            type="number"
            :min="-180"
            :max="180"
            :step="1"
            showInput
            v-model="state.data.rightSideOptions.particleRotation[1]"
            @change="handleChange('particleRotation', state.data.rightSideOptions)"
          />
        </el-form-item>
        <el-form-item label="Z">
          <ft-slider-input
            type="number"
            :min="-180"
            :max="180"
            :step="1"
            showInput
            v-model="state.data.rightSideOptions.particleRotation[2]"
            @change="handleChange('particleRotation', state.data.rightSideOptions)"
          />
        </el-form-item>
      </el-collapse-item>
    </el-collapse-item>
    <el-collapse-item name="粒子设置" title="粒子设置">
      <el-form-item label="粒子贴图">
        <div class="upload-box">
          <ft-upload
            v-model="state.data.rightSideOptions.texture"
            :multiple="false"
            :accept="['.jpg', '.jpeg', '.png']"
            :showFileList="true"
            :resouceUpload="true"
            resourceType="1"
            systemResouce="[2,5]"
            @change="handleChange('texture', state.data.rightSideOptions)"
          />
        </div>
      </el-form-item>
      <el-form-item label="粒子数量">
        <ft-input
          type="number"
          :control="true"
          :min="0"
          v-model="state.data.rightSideOptions.particleCount"
          @change="handleChange('particleCount', state.data.rightSideOptions)"
        ></ft-input>
      </el-form-item>
      <el-form-item label="生命周期">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maxAge"
          :min="0"
          :max="60"
          :step="0.1"
          :showInput="true"
          @change="handleChange('maxAge', state.data.rightSideOptions)"
        ></ft-slider-input>
      </el-form-item>
      <el-collapse-item title="粒子大小" name="粒子大小">
        <el-form-item
          v-for="(key, i) in state.data.rightSideOptions.size"
          :key="i"
          :label="state.directionLabel[i]"
        >
          <ft-slider-input
            type="number"
            :min="0"
            :max="10"
            :step="0.1"
            showInput
            v-model="state.data.rightSideOptions.size[i]"
            @change="handleChange('size', state.data.rightSideOptions)"
          ></ft-slider-input>
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item title="透明度" name="透明度">
        <el-form-item
          v-for="(key, i) in state.data.rightSideOptions.opacity"
          :key="i"
          :label="state.directionLabel[i]"
        >
          <ft-slider-input
            type="number"
            :min="0"
            :max="1"
            :step="0.1"
            showInput
            v-model="state.data.rightSideOptions.opacity[i]"
            @change="handleChange('opacity', state.data.rightSideOptions)"
          ></ft-slider-input>
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item title="粒子颜色" name="粒子颜色">
        <el-form-item
          v-for="(key, i) in state.data.rightSideOptions.color"
          :key="i"
          :label="state.directionLabel[i]"
        >
          <ft-color-picker
            v-model="state.data.rightSideOptions.color[i]"
            format="rgb"
            showInput
            @change="handleChange('color', state.data.rightSideOptions.color)"
          />
        </el-form-item>
      </el-collapse-item>
    </el-collapse-item>
    <el-collapse-item name="发射器设置" title="发射器设置">
      <el-collapse-item title="速度" name="速度">
        <el-form-item
          v-for="(key, i) in state.data.rightSideOptions.velocity"
          :key="i"
          :label="state.positonLabel[i]"
        >
          <ft-slider-input
            :controls="true"
            type="number"
            :step="0.1"
            :min="-10"
            :max="10"
            showInput
            v-model="state.data.rightSideOptions.velocity[i]"
            @change="handleChange('velocity', state.data.rightSideOptions)"
          />
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item title="重力方向" name="重力方向">
        <el-form-item
          v-for="(key, i) in state.data.rightSideOptions.acceleration"
          :key="i"
          :label="state.positonLabel[i]"
        >
          <ft-slider-input
            :controls="true"
            type="number"
            :step="0.1"
            :min="-10"
            :max="10"
            showInput
            v-model="state.data.rightSideOptions.acceleration[i]"
            @change="handleChange('acceleration', state.data.rightSideOptions)"
          />
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item title="扩散" name="扩散">
        <el-form-item
          v-for="(key, i) in state.data.rightSideOptions.velocitySpread"
          :key="i"
          :label="state.positonLabel[i]"
        >
          <ft-slider-input
            :controls="true"
            type="number"
            :min="-10"
            :max="10"
            :step="0.1"
            showInput
            v-model="state.data.rightSideOptions.velocitySpread[i]"
            @change="handleChange('velocitySpread', state.data.rightSideOptions)"
          />
        </el-form-item>
      </el-collapse-item>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';
import { emitterShape } from '@/option/layerConfig';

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
