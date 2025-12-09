<template>
  <div class="expired-layout">
    <div class="expired-logo"></div>
    <div class="expired-title">{{ title }}</div>
    <div class="expired-subtitle">{{ subtitle }}</div>
    <div class="expired-button" @click="gotoHome">立即续费</div>
  </div>
</template>
<script>
import { openUniqueWindow } from '@/utils/http';

const { VITE_APP_WEBSITE_PAY } = getAllEnv();
export default {
  name: '',
  data() {
    return {
      title: '您的VIP会员已到期',
      subtitle: '如果你对FunBI平台的服务还满意，请您继续支持我们吧！'
    };
  },
  methods: {
    gotoHome() {
      if (VITE_APP_WEBSITE_PAY) openUniqueWindow(VITE_APP_WEBSITE_PAY);
    }
  }
};
</script>
<style lang="scss" scoped>
.expired-layout {
  width: 100%;
  height: 100%;
  color: var(--ft-color-white);
  font-size: 16px;
  font-family: 'siayuan-normal';
  letter-spacing: 1px;
  background-color: #181a24;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  & > div {
    margin: 6px 0;
  }
  .expired-logo {
    width: 185px;
    height: 155px;
    background: url('@img/expired-logo.png') no-repeat;
    background-size: 100%;
  }
  .expired-title {
    font-size: 20px;
  }
  .expired-subtitle {
    color: #5f5e5e;
  }
  .expired-button {
    cursor: pointer;
    padding: 3px 15px;
    border-radius: 5px;
    background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
    transition: transform 0.25s linear;
    &:hover {
      transform: scale(1.05) translateZ(0);
    }
  }
}
</style>
