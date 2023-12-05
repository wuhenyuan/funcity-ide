<!--
 * @Author: Su
 * @Date: 2023-11-06 10:20:41
 * @LastEditTime: 2023-12-05 18:18:04
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\views\404.vue
-->
<template>
  <div class="exception">
    <div class="content">
      <h1>{{ config.title }}</h1>
      <div class="desc">{{ config.desc }}</div>
      <div class="action">
        <div @click="onBack">返回登录页</div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      config: {
        title: '404',
        desc: '抱歉，你访问的页面不存在或无权访问'
      }
    };
  },
  methods: {
    onBack() {
      // this.$router.go(-1)// 返回BI登录页
      // this.$router.replace({ path: '/login' });
      const baseurl = process.env.VITE_APP_FUNCITY_BASE_URL;
      window.open(`${baseurl}/login`, '_self');
    }
  },
  mounted() {
    console.log(
      '%c [  ]-38',
      'font-size:13px; background:#342083; color:#7864c7;',
      'this is 404 page'
    );
  }
};
</script>
<style lang="scss" scoped>
.exception {
  min-height: 5rem;
  height: 80%;
  align-items: center;
  text-align: center;
  margin-top: 1.5rem;
  color: #ffffff;
  font-family: Source Han Sans CN-Normal, Source Han Sans CN;
  .content {
    display: inline-block;
    flex: auto;
    h1 {
      color: #bfbfbf;
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.24rem;
    }
    .desc {
      color: #bfbfbf;
      font-size: 0.2rem;
      margin-bottom: 0.16rem;
    }
    .action {
      cursor: pointer;
      color: #bfbfbf;
      border: 1px solid;
      padding: 10px 10px;
      letter-spacing: 1px;
      transition: transform 0.25s ease-in-out;
      &:hover {
        color: #4d4d4d;
        transform: scale(1.05);
      }
    }
  }
}
</style>
