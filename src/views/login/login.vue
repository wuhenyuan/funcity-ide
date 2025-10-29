<template>
  <div class="login" ref="login">
    <video src="@img/login/login-bg.webm" autoplay loop muted class="login-bg"></video>
    <div class="login-header">
      <img class="logo-image" src="@img/frontop_logo.png" fit="contain" />
      <span class="logo-name"> {{ state.systemName }} </span>
    </div>
    <div class="login-layout" ref="loginBox">
      <!-- 注册 -->
      <registerVue @change="state.btnState = ''" v-if="state.btnState === 'register'"></registerVue>
      <!-- 忘记密码 -->
      <forgetPassword
        @change="state.btnState = ''"
        v-else-if="state.btnState === 'forget'"
      ></forgetPassword>
      <!-- 登录 -->
      <div class="login-container enter-x-animation" v-else>
        <el-form
          :model="loginForm"
          :rules="rules"
          ref="validateForm"
          label-width="1em"
          class="login-body"
          :hide-required-asterisk="false"
        >
          <div class="form-title">用户登录</div>
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名称"
              @keyup.enter="submit"
              suffix-icon="iconfont-yonghu"
            >
              <template #prepend>
                <span class="iconfont iconfont-yonghu el-input__prefix"></span>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              :type="state.passType"
              v-model="loginForm.password"
              show-password
              placeholder="请输入密码"
              @keyup.enter.stop="submit"
            >
              <!-- show-password -->
              <template #prepend>
                <span class="iconfont iconfont-lock el-input__prefix"></span>
              </template>
              <!-- <template #suffix>
                <span
                  :class="'passwordVisible el-input__suffix iconfont ' + state.passIcon"
                  v-show="loginForm.password.length"
                  @click="handlePassword"
                ></span>
              </template> -->
            </el-input>
          </el-form-item>
          <div class="flex flex-justify-between">
            <el-checkbox v-model="state.rememberActive">记住密码</el-checkbox>
            <span class="forget" @click="state.btnState = 'forget'">忘记密码</span>
          </div>
          <el-form-item class="login-body-button login-button">
            <el-button class="login-submit" type="primary" :loading="isLoading" @click="submit">
              登 录
            </el-button>
            <el-button class="register-submit login-submit" @click="loginMethod.register">
              注 册
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
    <div class="login-footer">
      <span>{{ state.footerMsg }}</span> |
      <a href="https://beian.miit.gov.cn/" target="_blank">粤ICP备2023101798号</a> |
      <a
        href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=44010602011413"
        target="_blank"
      >
        <img :src="guohui" fit="contain" />
        粤公网安备 44010602011413号
      </a>
    </div>
  </div>
</template>
<script setup>
import { nextTick, onMounted, reactive, ref } from 'vue';
import { useStore } from 'vuex';
import { useRoute, useRouter } from 'vue-router';
import { loginApi, getRoleRight } from '@/api/login';
import { Encrypt, Decrypt } from '@/utils/crypto';
import {
  setToken,
  setActive,
  getActive,
  deleteActive,
  deleteSession,
  getSession
} from '@/utils/auth';
import { ElLoading, ElMessage } from 'element-plus';
import registerVue from '@/views/login/register.vue';
import forgetPassword from '@/views/login/forgetPassword.vue';
import guohui from '@/assets/images/icon/guohui.d0289dc0.png';
import { cloneDeep, debounce } from 'lodash';

const store = useStore();
const route = useRoute();
const router = useRouter();
// const loadingController = new LoadingController();
const state = reactive({
  systemName: 'FunCityIDE平台',
  footerMsg: `©${new Date().getFullYear()} 广州凡拓数字创意科技股份有限公司 版权所有`,
  passType: 'password',
  passIcon: 'iconfont-biyanjing',
  rememberActive: false,
  isLoading: false,
  loadingInstance: null,
  btnState: ''
});
const validateForm = ref(null);
const loginForm = reactive({
  username: '',
  password: '',
  phone: '',
  smsCode: '',
  // 登录类型 | smsCode-短信登录，usernamePassword-用户密码登录，wechat-微信扫码登录
  loginType: 'usernamePassword'
});
const rules = reactive({
  username: [
    {
      required: true,
      message: '用户名称不能为空',
      trigger: ['blur', 'change']
    }
  ],
  password: [
    {
      required: true,
      message: '密码不能为空',
      trigger: ['blur', 'change']
    }
  ]
});
const changeActive = (info) => {
  const { username, password } = info || loginForm;
  loginForm.username = username || '';
  loginForm.password = password || '';
};
const loginMethod = {
  // 验证地址有效性
  getDataAfterSlash(str) {
    const match = str?.match(/\/([^\s]+)/);
    return match ? match[1] : null;
  },
  // 获取角色权益
  getRole() {
    getRoleRight().then((res) => {
      const { result, message, code } = res.data;
      if (code === 200) {
        const params = cloneDeep(result);
        // delete params.userInfo;
        store.commit('updateActiveField', {
          fields: ['infoByApplication'],
          values: [params]
        });
        const { redirect } = route.query;
        const setPath =
          redirect && redirect !== '/' && !redirect?.includes('login') ? redirect : '/display';
        // 增加登录后跳转回原地址
        const routePath = getSession('routePath');
        router.push({ path: loginMethod.getDataAfterSlash(routePath) ? routePath : setPath });
        state.loadingInstance.close();
      } else if (code === 983) {
        router.push({ path: '/expired' });
      } else {
        ElMessage.error(message);
      }
    });
  },
  register() {
    state.btnState = 'register';
  }
};
const submit = debounce(
  () => {
    state.btnState = 'submit';
    validateForm.value.validate((flag) => {
      if (!flag) return;
      state.loadingInstance = ElLoading.service({
        text: '',
        spinner: 'el-icon-loading',
        background: 'rgba(0,0,0,0.5)'
      });
      state.isLoading = !!state.isLoading;
      const formInfo = Encrypt(JSON.stringify(loginForm));
      const { username, password, loginType } = loginForm;
      loginApi({
        username,
        password: Encrypt(password),
        loginType
      }).then((res) => {
        const { result, message } = res.data;
        if (state.rememberActive) setActive('formInfo', 'rememberActive');
        else deleteActive('formInfo');
        setActive('publishInfo', formInfo);
        if (result) {
          deleteSession('copiedNav');
          setToken(result.token);
          setActive('userInfo', result.userInfo);
          deleteActive('teamInfo');
          store.commit('updateActiveField', {
            fields: ['userInfo'],
            values: [{ ...result.userInfo }]
          });
          loginMethod.getRole();
        } else {
          ElMessage.error(`提示：${message}`);
        }
      });
    });
  },
  500,
  {
    leading: true
  }
);

onMounted(() => {
  nextTick(() => {
    window.localStorage.removeItem('hotCity');
    window.loading.hideLoading();
    const isRemember = getActive('formInfo');
    if (isRemember === 'rememberActive') {
      state.rememberActive = true;
      changeActive(JSON.parse(Decrypt(getActive('publishInfo'))));
    }
  });
});
</script>
<style lang="scss" scoped>
$assets: '@img';
.login {
  height: 100%;
  color: #f0eaff;
  background-size: cover;
  font-family: siayuan-normal, siyuan-heavy;
  background-size: cover;
  background-position: center;
  text-align: left;

  .login-bg {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .login-header {
    position: fixed;
    top: 0;
    width: 100%;
    height: 64px;
    background: url($assets + '/bg/data_top_bg.png') no-repeat;
    background-size: 100% 100%;
    text-align: left;
    .logo-name,
    .logo-image {
      vertical-align: middle;
    }
    .logo-name {
      font-size: 26px;
      // font-family: siyuan-normal;
      font-style: italic;
      font-weight: 800;
      text-shadow: 0px 5px 7px rgba(171, 133, 241, 0.4);
    }
  }
  .login-footer {
    position: fixed;
    bottom: 0;
    height: 50px;
    line-height: 50px;
    width: 100%;
    text-align: center;
    background: rgba(240, 234, 255, 0.1);
    color: #a3abb7;
    & > span,
    & > a {
      // color: #f0eaff;
      color: #a3abb7;
      font-size: 12px;
      & > img {
        vertical-align: middle;
      }
    }
  }
  .login-layout {
    position: absolute;
    left: 66.6%;
    top: 50%;
    transform: translate(0, -50%);
    backdrop-filter: saturate(100%) blur(4px);
  }
  .login-container,
  .register-container {
    overflow: hidden;
    border-radius: 6px;
    background-image: url('@img/login/login-container.png');
    background-size: 100% 100%;
  }
  .register-container .login-body {
    width: 460px;
    padding: 20px 32px;
    .el-form-item__error {
      padding-top: 0;
    }
    .form-title {
      margin-bottom: 10px;
    }
    .el-input-number {
      width: 100%;
      .el-input-number__decrease,
      .el-input-number__increase {
        background-color: #252535;
        border: none;
      }
    }
    .el-form-item,
    .el-checkbox {
      margin: 0 0 15px 0;
      padding: 0 0;
    }
    .el-input__inner {
      height: 40px;
      padding-left: 10px !important;
    }
  }
  .login-body {
    padding: 32px 32px;
    width: 320px;
    border-radius: 5px;
    // border-top: 1px solid;
    // border-bottom: 1px solid;
    // border-image: linear-gradient(90deg, rgba(139, 88, 231, 0.2), #642cff, rgba(139, 88, 231, 0.2))  10 10 10;
    .el-form-item,
    .el-checkbox {
      margin: 0 0 35px 0;
      padding: 0 0;
      &.login-button {
        margin-bottom: 10px;
      }
    }
    .el-form-item:last-of-type {
      margin: 0 0 0 0;
    }
    .form-title {
      font-size: 24px;
      text-align: center;
      margin-bottom: 35px;
    }
    .el-form-item__content {
      margin: 0 !important;
      padding: 0 !important;
    }
    .el-checkbox__input.is-checked + .el-checkbox__label {
      color: #f0eaff;
    }
  }
  input {
    background-color: transparent; //设置input输入框的背景颜色为透明
  }

  :deep(.el-input) {
    .el-input__inner {
      height: 40px;
    }
    .el-input-group__append {
      width: 50px;
      cursor: pointer;
    }
  }

  .login-submit,
  .login-register {
    width: 100%;
    height: 50px;
    font-size: 18px;
    color: #f0eaff;
    border-color: #642cff;
    border-radius: 4px;
    background-image: linear-gradient(180deg, #8b58e7, #642cff);
  }
  .login-register {
    border-color: #454343;
    background: transparent;
  }
}
.forget {
  color: rgb(96, 98, 102);
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    color: #f0eaff;
  }
}
.register-submit {
  width: 100%;
  height: 50px;
  margin: 10px 0 0 0 !important;
  background: transparent !important;
  border-color: #454343 !important;
}
:deep(.el-form-item__content) {
  width: 100% !important;
  padding-right: 0 !important;
  margin-left: 0 !important;
}
</style>
