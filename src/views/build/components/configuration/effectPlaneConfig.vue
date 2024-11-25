<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="基础设置" name="基础设置">
      <el-collapse-item name="中心点" title="中心点">
        <el-form-item label="X">
          <ft-input
            v-model="state.data.rightSideOptions.center.x"
            type="number"
            :min="-180"
            @change="handleChange('center', state.data.rightSideOptions.center)"
          />
        </el-form-item>
        <el-form-item label="Y">
          <ft-input
            v-model="state.data.rightSideOptions.center.y"
            type="number"
            :max="180"
            @change="handleChange('center', state.data.rightSideOptions.center)"
          />
        </el-form-item>
        <el-form-item label="Z">
          <ft-input
            v-model="state.data.rightSideOptions.center.z"
            type="number"
            @change="handleChange('center', state.data.rightSideOptions.center)"
          />
        </el-form-item>
      </el-collapse-item>
      <el-form-item label="透明度">
        <ft-slider-input
          v-model="state.data.rightSideOptions.opacity"
          :min="0"
          :max="1"
          :step="0.01"
          :showInput="true"
          @change="handleChange('opacity', state.data.rightSideOptions.opacity)"
        />
      </el-form-item>
      <el-form-item label="范围">
        <ft-slider-input
          v-model="state.data.rightSideOptions.range"
          :min="0"
          :max="3000"
          :showInput="true"
          @change="handleChange('range', state.data.rightSideOptions.range)"
        />
      </el-form-item>
    </el-collapse-item>
    <ft-collapse-item name="填充效果" title="填充效果">
      <el-tabs
        v-model="state.data.rightSideOptions.type"
        @tab-change="handleChange('type', state.data.rightSideOptions.type)"
      >
        <el-tab-pane label="图片" name="img">
          <el-form-item label="贴图">
            <div class="upload-box">
              <ft-upload
                v-model="state.data.rightSideOptions.imgurl"
                :multiple="false"
                :accept="['.jpg', '.jpeg', '.png']"
                :showFileList="true"
                :resouceUpload="true"
                resourceType="1"
                systemResouce="[2,5]"
                @change="handleChange('imgurl', state.data.rightSideOptions.imgurl)"
              />
            </div>
          </el-form-item>
          <el-form-item label="重复次数">
            <ft-slider-input
              :min="0"
              :max="100"
              :step="1"
              showInput
              v-model="state.data.rightSideOptions.imgRepeat"
              @change="handleChange('imgRepeat', state.data.rightSideOptions.imgRepeat)"
            />
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane label="视频" name="video">
          <el-form-item label="特效视频">
            <div class="upload-box">
              <ft-upload
                v-model="state.data.rightSideOptions.videoUrl"
                :multiple="false"
                :accept="['.mp4', '.webm']"
                :showFileList="true"
                :resouceUpload="true"
                resourceType="2"
                systemResouce="[2,5]"
                @change="handleChange('videoUrl', state.data.rightSideOptions.videoUrl)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
      </el-tabs>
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
