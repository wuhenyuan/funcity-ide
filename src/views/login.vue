<template>
  <div class="Loginbox flex flex-wrap flex-center">
    <video
      src="@/assets/images/login/login-earth.webm"
      autoplay
      muted
      preload="Metadata"
      loop
      class="login-earth"
    ></video>

    <!-- 渐隐 -->
    <div class="login flex flex-wrap flex-center">
      <!-- 标题 -->
      <video
        src="@/assets/images/login/login-title.webm"
        muted
        autoplay
        preload="Metadata"
        ref="titlesDom"
      ></video>
      <template v-if="loginLoading">
        <el-form
          class="login-form"
          ref="validateUser"
          :model="formInfo"
          :hide-required-asterisk="false"
        >
          <el-form-item
            label="用户名"
            prop="account"
            :rules="rules.account"
            :error="error.userError"
          >
            <el-input v-model="formInfo.account" :clearable="true" id="user"></el-input>
          </el-form-item>
          <el-form-item
            label="密&nbsp;&nbsp;&nbsp;&nbsp;码"
            class="password-box"
            prop="password"
            :rules="rules.password"
            :error="error.passError"
          >
            <el-input
              type="password"
              :show-password="true"
              v-model="formInfo.password"
              id="password"
            ></el-input>
          </el-form-item>
          <div class="button" @click="handleLogin">登录</div>
        </el-form>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import { useRouter } from 'vue-router';
// import { localSet, setSess, removeSess } from '@/utils/auth';
// import { axiosServerUrl } from '@/config/index';
import { useStore } from 'vuex';

// const instance = getCurrentInstance();
// const post = instance.appContext.config.globalProperties.$axiosPost;
const router = useRouter();
const titlesDom = ref(null);
const validateUser = ref(null);
const store = useStore();
const error = ref({
  userError: '',
  passError: ''
});
const formInfo = ref({
  grantType: 'password',
  account: '',
  password: ''
});

const rules = reactive({
  account: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('账号名称不能为空'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  password: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('密码不能为空'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
});
// 登录表单显隐
const loginLoading = ref(false);

// 标题视频结束前2秒显示登录表单
function videoControl() {
  titlesDom.value.addEventListener('loadedmetadata', () => {
    // 获取视频时长
    const videoTimer = titlesDom.value.duration;
    setTimeout(() => {
      loginLoading.value = true;
    }, videoTimer * 1000 - 2000);
  });
}
const handleLogin = () => {
  error.value.userError = '';
  error.value.passError = '';
  validateUser.value.validate((flag) => {
    if (!flag) return false;
    router.push('/index');
    // post(`${axiosServerUrl}hanLan/login`, formInfo.value).then((res) => {
    //   const { code, result } = res;
    //   if (code === 200) {
    //     localSet('hanLan_token', result.token);
    //     // localSet('userName', result.userInfo.username);
    //     setSess('userName', result.userInfo.username);
    //     routerInfo.value = '/index';
    //   } else {
    //     if (result.content.indexOf('账号') >= 0) error.value.userError = '用户名错误';
    //     if (result.content.indexOf('密码') >= 0) error.value.passError = '密码错误';
    //   }
    // });
    return true;
  });
};
window.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleLogin();
  }
});
onMounted(() => {
  localStorage.removeItem('xxx_token');
  sessionStorage.removeItem('userName');
  // removeSess('activePage');
  // 初始化loading
  store.commit('setInitLoading', false);
  store.commit('setHomeActive', 1);
  videoControl();
});
</script>
<style lang="scss" scoped>
.Loginbox {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  overflow: hidden;
  background-image: url('@/assets/images/login/login-bg.png');
  background-size: 100% 100%;

  video {
    width: 100%;
    // height: 100%;
    object-fit: contain;
  }
  .login-earth {
    position: absolute;
    bottom: 0;
  }
  @keyframes a {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
  .login {
    height: 300px;
    position: absolute;
    top: 20%;
    .login-form {
      animation: a 2s;
    }
    div {
      margin-bottom: 60px;
    }
    .button {
      width: 110px;
      height: 42px;
      font-size: 24px;
      letter-spacing: 5px;
      text-align: center;
      line-height: 42px;
      cursor: pointer;
      margin: 0 auto;
      background: url('@/assets/images/login/login-btn.png');
      background-size: contain;

      &:hover {
        background: url('@/assets/images/login/login-btn-active.png');
        background-size: contain;
      }
    }
    .password-box .el-form-item__label {
      color: red !important;
    }
  }
}
:deep(.el-form) {
  .el-form-item {
    height: 47px;
    line-height: 47px;
    padding-right: 160px;
  }
  .el-form-item__label {
    width: 160px;
    font-size: 30px;
    color: #fff;
    line-height: 47px;
    padding-right: 40px;
    letter-spacing: 1px;
    text-align: left !important;
    display: block;
  }

  .el-input {
    width: 410px;
    height: 47px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.5);
    border-color: transparent;
    outline: none;
    box-shadow: 0 0 18px #0295ff;
    -moz-box-shadow: 0 0 10px #0295ff;
    -webkit-box-shadow: 0 0 18px #0295ff;
    font-size: 19px;
    font-weight: 500;
    // padding: 0 0 0 20px;
    &__wrapper {
      background-color: transparent;
      border: none !important;
      outline: none;
      padding: 0;
      box-shadow: none;
      padding-right: 10px;
      border-radius: 10px;
    }
    &__inner {
      color: #fff;
      font-size: 26px;
      padding-left: 20px;
    }
  }
  .is-error .el-input {
    box-shadow: 0 0 18px rgba(168, 39, 39, 1);
    -moz-box-shadow: 0 0 10px rgba(168, 39, 39, 1);
    -webkit-box-shadow: 0 0 18px rgba(168, 39, 39, 1);
  }
}
#user {
  margin-left: 30px;
}
</style>
