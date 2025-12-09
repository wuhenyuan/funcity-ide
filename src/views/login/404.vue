<template>
  <div class="exception">
    <div class="content-bg">
      <div class="content-bg-1">
        <backgroundBoard></backgroundBoard>
        <div class="content">
          <h1>{{ config.title }}</h1>
          <div class="desc">{{ config.desc }}</div>
          <div class="action">
            <div @click="onBack">返回首页</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import backgroundBoard from '@/components/backgroundBoard.vue';
import { openUniqueWindow } from '@/utils/http';

export default {
  components: { backgroundBoard },
  data() {
    return {
      config: {
        title: '404',
        desc: '访问的页面不存在，可点击按钮返回首页'
      }
    };
  },
  methods: {
    onBack() {
      openUniqueWindow('https://www.frontop.cloud/show_list.php?id=7');
    }
  }
};
</script>
<style lang="scss" scoped>
.exception {
  height: 100%;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--ft-color-white);
  font-family: Source Han Sans CN-Normal, Source Han Sans CN;
  background-color: #181a24;
  .content-bg,
  .content-bg-1 {
    width: 550px;
    height: 550px;
    border-radius: 50%;
    box-shadow: inset 0 0 10px rgba(0, 0, 0, 1), 0.5px 1px 0px rgba(250, 250, 250, 0.25);
    background-color: #1a1e2d;
    position: absolute;
    top: 45%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .content-bg {
    -webkit-box-reflect: below 10px linear-gradient(transparent, transparent, rgba(0, 0, 0, 0.33));
  }
  .content-bg-1 {
    width: 420px;
    height: 420px;
    background-color: #192037;
    top: 50%;
    overflow: hidden;
  }
  .content {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    h1 {
      font-size: 150px;
      font-weight: 600;
      margin-bottom: 50px;
      text-shadow: 3px 3px black, 3px 4px black;
    }
    .desc {
      font-size: 16px;
      margin-bottom: 30px;
    }
    .action {
      width: 100px;
      cursor: pointer;
      color: var(--ft-color-black);
      border: 1px solid;
      padding: 5px 5px;
      letter-spacing: 1px;
      border-radius: 20px;
      margin: 0 auto;
      transition: transform 0.25s ease-in-out;
      background-color: var(--ft-color-white);
      &:hover {
        // background-image: linear-gradient(180deg, #8b58e7, #642CFF);
        transform: scale(1.05);
      }
    }
  }
}
</style>
