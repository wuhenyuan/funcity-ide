<!--
 * @Author: your name
 * @Date: 2021-11-05 15:28:18
 * @LastEditTime: 2022-09-28 14:47:06
 * @LastEditors: su
 * @Description: hls视频流播放 支持hls、flv、mp4格式视频
 * @FilePath: \vue3_vite_template\src\components\ft-video\video-hls.vue
-->
<template>
  <div class="videoDemo">
    <video class="my-video" muted ref="myVideo" preload="none" :controls="controls"></video>
    <div class="video-tips" ref="videoTips"></div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref, defineProps, watch, onUnmounted } from 'vue';
import Hls from 'hls.js';
import Flv from 'flv.js';
// import { ElMessage } from 'element-plus';
// import { get } from '@/utils/axios';

const VIDEO_MESSAGE = {
  LOADING: '正在载入视频...',
  FAILED: '视频载入失败',
  RETRY: '正在尝试重新载入...',
  NOT_SUPPORTED: '当前浏览器不支持播放',
  NO_SOURCE: '无视频源'
};
// 在线测试地址 https://open.ys7.com/v3/openlive/E10668433_1_1.m3u8?expire=1664027961&id=363444666731335680&t=346b970f0d5cb5d5b5e4734d966275a61fb9efd5038c7a75b7435423c5716908&ev=100
const props = defineProps({
  url: {
    type: String,
    default: ''
  },
  controls: {
    type: Boolean,
    default: false
  }
});
const videoInfo = ref({
  name: 'videoHls',
  url: 'props.url'
});

const myVideo = ref(null);
const videoTips = ref(null);
const hls = new Hls();
const isMp4 = (url) => {
  const video = myVideo.value;
  video.src = url;
  video.autoPlay = true;
  video.loop = true;
  const playPromise = video.play();
  if (playPromise) {
    playPromise
      .then(() => {
        setTimeout(() => {}, video.duration * 1000);
        videoTips.value.innerHTML = '';
      })
      .catch((e) => {
        console.log(e);
      });
  }
};

const isSupported = (url) => {
  const video = myVideo.value;
  hls.loadSource(url);
  hls.attachMedia(video);

  hls.on(Hls.Events.MANIFEST_PARSED, () => {
    nextTick(() => {
      video.play();
      videoTips.value.innerHTML = '';
    });
  });
  hls.on(Hls.Events.ERROR, (event, data) => {
    if (data.fatal) {
      videoTips.value.innerHTML = '设备离线';
      switch (data.type) {
        case Hls.ErrorTypes.NETWORK_ERROR:
          // try to recover network error
          if (
            data.details === Hls.ErrorDetails.MANIFEST_LOAD_ERROR ||
            data.details === Hls.ErrorDetails.MANIFEST_LOAD_TIMEOUT ||
            data.details === Hls.ErrorDetails.MANIFEST_PARSING_ERROR
          ) {
            hls.loadSource(videoInfo.value.url);
          } else {
            hls.startLoad();
          }
          break;
        case Hls.ErrorTypes.MEDIA_ERROR:
          hls.recoverMediaError();
          break;
        default:
          // cannot recover
          hls.destroy();
          break;
      }
    }
  });
};

const isSupportedFlv = (url) => {
  videoTips.value.innerHTML = '';
  const video = myVideo.value;
  const flvPlayer = Flv.createPlayer({
    type: 'flv',
    url // 你的url地址
  });
  flvPlayer.attachMediaElement(video);
  flvPlayer.load();
  flvPlayer.play();
};

const playerVideo = (url) => {
  videoTips.value.innerHTML = VIDEO_MESSAGE.LOADING;
  if (url && url.indexOf('.mp4') > 0) {
    isMp4(url);
  } else if (url.indexOf('Flv') > 0) {
    isSupportedFlv(url);
  } else if (Hls.isSupported()) {
    isSupported(url);
  }
};

const init = (url) => {
  if (url) {
    videoInfo.value.url = url;
    playerVideo(url);
  }
};
onMounted(() => {
  init(props.url);
});
onUnmounted(() => {
  hls.destroy();
  myVideo.value = null;
});
watch(
  () => props.url,
  (val) => {
    init(val);
  }
);
</script>
<style lang="scss">
html,
body {
  width: 100%;
  height: 100%;
  background: transparent;
}

#app::before {
  background-image: none;
}

.videoDemo {
  width: 100%;
  height: 100%;
  position: relative;
  // margin: 0.04rem auto 0.24rem;
  .my-video {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
  .video-tips {
    position: absolute;
    top: 45%;
    text-align: center;
    width: 100%;
  }
}
</style>
