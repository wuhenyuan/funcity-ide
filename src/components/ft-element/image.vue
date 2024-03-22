<!--
 * @Author: Su
 * @Date: 2024-03-20 14:52:23
 * @LastEditTime: 2024-03-22 14:50:06
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\ft-element\image.vue
-->
<template>
  <div class="ft-card-box">
    <div class="card-content">
      <span v-if="!getFileType(cardUrl)">资源损坏</span>
      <video v-if="isVideo" :src="getFileUrl(cardUrl)" :muted="false" :loop="true"></video>
      <img v-else-if="getFileType(cardUrl) === 'geojson'" src="@/assets/images/json.png" alt="" />
      <img
        v-else-if="getFileType(cardUrl) === 'hdr'"
        class="upload-img"
        :src="getFileUrl()"
        alt=""
      />
      <img v-else :src="getFileUrl(cardUrl)" alt="" />
      <div :class="`tip-img ${getTipInfo(cardUrl)}`"></div>
    </div>
    <div class="card-info flex flex-wrap flex-center">
      <div class="card-item card-label text-overflow">{{ name }}</div>
      <div class="card-item card-time text-overflow">{{ time.split(' ')[0] }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed, defineProps, reactive } from 'vue';
import { getFileUrl } from '@/utils/file';
import { getFileType } from '@/utils/util';

const props = defineProps({
  url: { type: String, default: '' },
  name: { type: String, default: '' },
  time: { type: String, default: '' }
});

const state = reactive({
  acceptInfo: {
    1: ['.png', '.jpg', '.gif'],
    2: ['.mp4', '.webm'],
    3: ['.hdr'],
    4: ['.geojson', '.json'],
    5: ['.zip']
  }
});
const cardUrl = computed(() => {
  return getFileUrl(props.url);
});
const isVideo = computed(() => {
  return getFileType(cardUrl.value)
    ? false
    : getFileType(cardUrl.value).indexOf(state.acceptInfo['2'].toString()) >= 0;
});
const getTipInfo = (res) => {
  const type = getFileType(res);
  let iconName = '';
  switch (type) {
    case 'png':
    case 'jpg':
    case 'gif':
      iconName = 'picture-icon';
      break;
    case 'mp4':
    case 'webm':
      iconName = 'video-icon';
      break;
    case 'hdr':
      iconName = 'iconfont iconfont-hdr';
      break;
    case 'geojson':
    case 'json':
      iconName = 'iconfont iconfont-json-full';
      break;
    case 'glb':
      iconName = 'model-icon';
      break;
    case 'zip':
      iconName = 'iconfont iconfont-zip';
      break;
    default:
      break;
  }
  return iconName;
};
</script>

<style lang="scss" scoped>
.ft-card-box {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  position: relative;
  background: #1d262e;
  img,
  video {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .card-content {
    height: calc(100% - 36px);
    background: #292b38;
  }
  .card-info {
    color: var(--font-color);
    text-align: left;
    font-size: 14px;
    font-size: 12px;
    width: 100%;
    height: 40px;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: absolute;
    bottom: 0;
    background: #1d262e;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    padding: 0 10px;
    .card-item {
      flex: 1 0 100%;
    }
  }
}
</style>
