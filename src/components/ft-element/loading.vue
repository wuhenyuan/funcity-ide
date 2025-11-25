<template>
  <transition name="animation">
    <div v-if="visable" id="funCity-loading-mask" ref="loading">
      <div class="loading-container">
        <video class="custom-loading-video" :src="loadingVideo" autoplay loop muted />
        <div class="custom-loading-bar-box" :style="{ backgroundImage: `url(${progressBottom})` }">
          <div
            v-if="progress"
            id="custom-loading-bar"
            :style="{ width: `${progress}%`, backgroundImage: `url(${progressBg})` }"
          ></div>
        </div>
      </div>
    </div>
  </transition>
</template>
<script>
import loadingVideo from '../../assets/images/loading/loading.webm';
import progressBottom from '../../assets/images/loading/progress-bottom.png';
import progressBg from '../../assets/images/loading/progress.png';

export default {
  name: 'LoadingProgress',
  data() {
    return {
      loadingVideo,
      progressBottom,
      progressBg,
      visable: false,
      text: '拼命加载中...',
      background: 'rgba(0, 0, 0, 0.8)',
      spinner: 'el-icon-loading',
      zIndex: 9999,
      type: 'normal',
      progress: 0
    };
  },
  mounted() {
    this.visable = false;
  },
  methods: {
    hideLoading() {
      setTimeout(() => {
        this.visable = false;
      }, 500);
    }
  }
};
</script>
<style lang="scss" scoped>
#funCity-loading-mask {
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  .loading-container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .custom-loading-video {
    width: 200px;
    height: 200px;
  }
  .custom-loading-text {
    transform: translate(-50%, -50%);
    text-shadow: 0 0 10px #00fced;
    font-size: 24px;
    color: var(--ft-color-white);
    font-family: '优设标题黑';
  }
  .custom-loading-bar-box {
    overflow: hidden;
    width: 176px;
    height: 16px;
    // background-image: url('@/assets/images/loading/progress-bottom.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center center;
    border-radius: 8px;
    margin: auto;
    padding: 0 4px;
    margin-top: -50px;
    #custom-loading-bar {
      height: 8px;
      margin: 4px 0;
      box-sizing: border-box;
      border-radius: 8px;
      // background-image: url('@/assets/images/loading/progress.png');
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center center;
      transition: all 1s linear;
      width: 1%;
      position: relative;
      overflow: hidden;
      animation: width 1s linear 0s;
      -webkit-animation: all 1s linear 0s;
      -webkit-animation-delay: 0s;
      animation-delay: 0s;
      -webkit-animation-delay: 0s;
      &::after {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 50px;
        height: 100%;
        border-radius: 8px;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.1), rgba(0, 202, 188, 0.1));
        overflow: hidden;
        box-shadow: 0 0 20px 2px rgba(255, 255, 255, 0.2);
      }
    }
  }
}
</style>
