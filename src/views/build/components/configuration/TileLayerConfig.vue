<template>
  <el-collapse v-model="state.active" class="layer-collapse">
    <el-collapse-item name="底图设置" title="底图设置">
      <el-form-item label="类型">
        <ft-input v-model="state.data.subType" :disabled="true" />
      </el-form-item>
      <template v-if="state.data.subType === 'wmts'">
        <el-form-item v-if="state.data.rightSideOptions.zIndex" label="底图层级">
          <el-input
            v-model="state.data.rightSideOptions.zIndex"
            placeholder="请输入底图层级"
            @change="handleChange('zIndex', state.data.rightSideOptions.zIndex)"
          ></el-input>
        </el-form-item>
        <el-form-item label="url">
          <ft-input
            v-model="state.data.rightSideOptions.url"
            type="textarea"
            placeholder="请输入url"
            @change="handleChange('url', state.data)"
          />
        </el-form-item>
        <el-form-item label="数据格式">
          <ft-select
            v-model="state.data.rightSideOptions.layerFormat"
            :dic="imageType"
            placeholder="请选择"
            @change="handleChange('layerFormat', state.data)"
          />
        </el-form-item>
        <el-form-item label="坐标系">
          <ft-input
            v-model="state.data.rightSideOptions.crs"
            placeholder="请输入坐标系"
            @change="handleChange('crs', state.data)"
          />
        </el-form-item>
      </template>
      <template v-if="state.data.subType === 'wms'">
        <el-form-item label="url">
          <el-input
            v-model="state.data.rightSideOptions.urlTemplate"
            type="textarea"
            placeholder="请输入url"
            @change="handleChange('urlTemplate', state.data.rightSideOptions.urlTemplate)"
          ></el-input>
        </el-form-item>
        <el-form-item label="底图层级">
          <el-input
            v-model="state.data.rightSideOptions.zIndex"
            placeholder="请输入底图层级"
            @change="handleChange('zIndex', state.data.rightSideOptions.zIndex)"
          ></el-input>
        </el-form-item>
        <el-form-item label="图层类型">
          <el-input
            v-model="state.data.rightSideOptions.layers"
            placeholder="请输入图层类型"
            @change="handleChange('layers', state.data.rightSideOptions.layers)"
          ></el-input>
        </el-form-item>
        <el-form-item label="坐标系">
          <el-input
            v-model="state.data.rightSideOptions.crs"
            placeholder="请输入坐标系"
            @change="handleChange('crs', state.data.rightSideOptions.crs)"
          ></el-input>
        </el-form-item>
        <el-form-item label="样式">
          <el-input
            v-model="state.data.rightSideOptions.style"
            placeholder="请输入样式"
            @change="handleChange('style', state.data.rightSideOptions.style)"
          ></el-input>
        </el-form-item>
        <el-form-item label="版本">
          <ft-select
            v-model="state.data.rightSideOptions.version"
            :dic="state.options.versionData"
            placeholder="请选择"
            @change="handleChange('version', state.data.rightSideOptions.version)"
          />
        </el-form-item>
        <el-form-item label="数据格式">
          <ft-select
            v-model="state.data.rightSideOptions.format"
            :dic="state.options.wmsFormatData"
            placeholder="请选择"
            @change="handleChange('format', state.data.rightSideOptions.format)"
          />
        </el-form-item>
        <el-form-item label="是否透明">
          <ft-select
            v-model="state.data.rightSideOptions.transparent"
            :dic="state.options.isTransparent"
            placeholder="请选择"
            @change="handleChange('transparent', state.data.rightSideOptions.transparent)"
          />
        </el-form-item>
      </template>
      <template v-if="state.data.subType === 'arcgis'">
        <el-form-item label="url">
          <el-input
            v-model="state.data.rightSideOptions.urlTemplate"
            type="textarea"
            placeholder="请输入url"
            @change="handleChange('urlTemplate', state.data.rightSideOptions.urlTemplate)"
          />
        </el-form-item>
        <el-form-item label="底图层级">
          <el-input
            v-model="state.data.rightSideOptions.zIndex"
            placeholder="请输入底图层级"
            @change="handleChange('zIndex', state.data.rightSideOptions.zIndex)"
          ></el-input>
        </el-form-item>
      </template>
      <!-- <el-form-item label="设为底图">
              <el-checkbox
                :disabled="!isBaseLayer"
                v-model="state.data.rightSideOptions.isBaseLayer"
                @change="handleChange('isBaseLayer', state.data.rightSideOptions.isBaseLayer)"
              />
            </el-form-item> -->
    </el-collapse-item>
    <ft-collapse-item
      v-if="state.data.rightSideOptions.maskOptions"
      v-model:disabled="state.data.rightSideOptions.maskOptions.enable"
      name="颜色校正"
      title="颜色校正"
      :is-disabled="true"
      switch-show
      @handleVisible="handleChange('enable', state.data.rightSideOptions.maskOptions.enable)"
    >
      <el-form-item label="亮度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maskOptions.brightness"
          :min="0"
          :max="800"
          :step="1"
          type="input"
          show-input
          @change="handleChange('brightness', state.data.rightSideOptions.maskOptions)"
        />
      </el-form-item>
      <el-form-item label="对比度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maskOptions.contrast"
          :min="0"
          :max="200"
          :step="1"
          type="input"
          show-input
          @change="handleChange('contrast', state.data.rightSideOptions.maskOptions)"
        />
      </el-form-item>
      <el-form-item label="色调">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maskOptions['hue-rotate']"
          :min="0"
          :max="360"
          :step="1"
          type="input"
          show-input
          @change="handleChange('hue-rotate', state.data.rightSideOptions.maskOptions)"
        />
      </el-form-item>
      <el-form-item label="反转">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maskOptions.invert"
          :min="0"
          :max="100"
          :step="1"
          type="input"
          show-input
          @change="handleChange('invert', state.data.rightSideOptions.maskOptions)"
        />
      </el-form-item>
      <el-form-item label="饱和度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maskOptions.saturate"
          :min="0"
          :max="2000"
          :step="1"
          type="input"
          show-input
          @change="handleChange('saturate', state.data.rightSideOptions.maskOptions)"
        />
      </el-form-item>
      <el-form-item label="深褐色">
        <ft-slider-input
          v-model="state.data.rightSideOptions.maskOptions.sepia"
          :min="0"
          :max="100"
          :step="1"
          type="input"
          show-input
          @change="handleChange('sepia', state.data.rightSideOptions.maskOptions)"
        />
      </el-form-item>
    </ft-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';
import { imageType } from '@/option/layerConfig';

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
const state = reactive({ ...props.modelValue, active: ['底图设置'] });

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
