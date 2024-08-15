<template>
  <transition name="animation">
    <div id="funCity-loading-mask" v-show="visable" ref="loading">
      <div class="loading-container">
        <video
          class="custom-loading-video"
          src="@/assets/images/loading/loading-mask-scene.webm"
          autoplay
          loop
          muted
        />
        <!-- <div class="custom-loading-text">{{ state.text }}</div> -->
        <div class="custom-loading-bar-box">
          <div id="custom-loading-bar" :style="{ width: `${progress}%` }"></div>
        </div>
      </div>
    </div>
  </transition>
</template>
<script>
export default {
  name: 'loading-progress',
  data() {
    return {
      visable: false,
      text: '拼命加载中...',
      background: 'rgba(0, 0, 0, 0.5)',
      spinner: 'el-icon-loading',
      zIndex: 9999,
      type: 'normal',
      progress: 1
    };
  },
  watch: {
    progress(val) {
      if (val >= 1 && this.type === 'map') this.setDelay();
    }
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
  background-color: rgba(0, 0, 0, 0.3);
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
    color: #fff;
    font-family: '优设标题黑';
  }
  .custom-loading-bar-box {
    overflow: hidden;
    width: 176px;
    height: 16px;
    background-image: url('@img/loading/progress-bottom.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center center;
    border-radius: 8px;
    margin: auto;
    padding: 0 4px;
    #custom-loading-bar {
      height: 8px;
      margin: 4px 0;
      box-sizing: border-box;
      border-radius: 8px;
      background-image: url('@img/loading/progress.png');
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center center;
      transition: all 0.8s linear 0s;
      width: 1%;
    }
  }
}
</style>
