<template>
  <transition name="animation">
    <div id="funCity-loading-mask" v-if="visable" ref="loading">
      <div class="loading-container">
        <video
          class="custom-loading-video"
          src="@/assets/images/loading/loading.webm"
          autoplay
          loop
          muted
        />
        <!-- <div class="custom-loading-text">{{ state.text }}</div> -->
        <div class="custom-loading-bar-box">
          <div id="custom-loading-bar" v-if="progress" :style="{ width: `${progress}%` }"></div>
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
      background: 'rgba(0, 0, 0, 0.8)',
      spinner: 'el-icon-loading',
      zIndex: 9999,
      type: 'normal',
      progress: 0
    };
  },
  methods: {
    showLoading: (params) => {
      Object.keys(params).forEach((item) => {
        this[item] = params[item];
      });
      this.visable = true;
    },
    hideLoading() {
      setTimeout(() => {
        this.visable = false;
      }, 500);
    }
  },
  mounted() {
    this.visable = false;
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
    margin-top: -50px;
    #custom-loading-bar {
      height: 8px;
      margin: 4px 0;
      box-sizing: border-box;
      border-radius: 8px;
      background-image: url('@img/loading/progress.png');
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
      // @keyframes width {
      //   0% {
      //     width: 1%;
      //   }
      //   100% {
      //     width: 100%;
      //   }
      // }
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
        animation: loading 1s ease-in-out 0s infinite;
        // -webkit-animation-duration: 0.5s;
        // -webkit-animation-fill-mode: both;
        // animation-duration: 0.85;
        // animation-fill-mode: both;
        // -webkit-animation-iteration-count: infinite;
        // animation-iteration-count: infinite;
        // -webkit-animation-name: popOutLeft;
        // animation-name: popOutLeft;
        // -webkit-animation-duration: 2;
        // animation-duration: 2s;
      }
    }
  }
}
</style>
