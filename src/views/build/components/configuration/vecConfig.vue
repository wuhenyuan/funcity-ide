<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="海洋" name="海洋">
      <el-tabs
        class="sky-tabs"
        v-model="state.data.rightSideOptions.sea.type"
        @tab-click="handleSeaTypeTabClick"
      >
        <el-tab-pane label="颜色" name="color">
          <el-form-item label="填充">
            <ft-color-picker
              v-model="state.data.rightSideOptions.sea.color"
              format="rgb"
              showInput
              @change="handleChange('sea.color', state.data.rightSideOptions.sea.color, _)"
            />
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane label="贴图" name="pic">
          <el-form-item label="图片填充">
            <div class="upload-box">
              <ft-upload
                v-model="state.data.rightSideOptions.sea.url"
                :multiple="false"
                :accept="['.jpg', '.jpeg', '.png']"
                :showFileList="true"
                :resouceUpload="true"
                resourceType="1"
                systemResouce="[2,5]"
                @change="handleChange('sea.url', state.data.rightSideOptions.sea.url, _)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
        <el-form-item label="透明度">
          <ft-slider-input
            :min="0"
            :max="5"
            :step="0.1"
            showInput
            v-model="state.data.rightSideOptions.sea.opacity"
            @change="handleChange('sea.opacity', state.data.rightSideOptions.sea.opacity, _)"
          />
        </el-form-item>
      </el-tabs>
    </el-collapse-item>
    <el-collapse-item title="陆地" name="陆地">
      <el-tabs
        class="sky-tabs"
        v-model="state.data.rightSideOptions.land.type"
        @tab-click="handleLandTypeTabClick"
      >
        <el-tab-pane label="颜色" name="color">
          <el-form-item label="填充">
            <ft-color-picker
              v-model="state.data.rightSideOptions.land.color"
              format="rgb"
              showInput
              @change="handleChange('land.color', state.data.rightSideOptions.land.color, _)"
            />
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane label="贴图" name="pic">
          <el-form-item label="图片填充">
            <div class="upload-box">
              <ft-upload
                v-model="state.data.rightSideOptions.land.url"
                :multiple="false"
                :accept="['.jpg', '.jpeg', '.png']"
                :showFileList="true"
                :resouceUpload="true"
                resourceType="1"
                systemResouce="[2,5]"
                @change="handleChange('land.url', state.data.rightSideOptions.land.url, _)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
      </el-tabs>
      <el-form-item label="透明度">
        <ft-slider-input
          :min="0"
          :max="5"
          :step="0.1"
          showInput
          v-model="state.data.rightSideOptions.land.opacity"
          @change="handleChange('opacity', state.data.rightSideOptions.land.opacity, _)"
        />
      </el-form-item>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, defineEmits, watch } from 'vue';
import _ from 'lodash';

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

const handleSeaTypeTabClick = (e) => {
  state.data.rightSideOptions.sea.type = e.paneName;
  handleChange('sea.type', e.paneName);
};

const handleLandTypeTabClick = (e) => {
  state.data.rightSideOptions.land.type = e.paneName;
  handleChange('land.type', e.paneName);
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
