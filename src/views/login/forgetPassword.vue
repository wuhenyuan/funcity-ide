<template>
  <div class="login-container enter-x-animation">
    <el-form
      ref="validateForm"
      :model="forgotForm"
      :rules="rules"
      class="register-body"
      :hide-required-asterisk="false"
    >
      <div class="form-title">忘记密码</div>
      <el-form-item prop="email">
        <div class="flex canSendCaptchaContent">
          <ft-input v-model="forgotForm.email" placeholder="邮箱，用于接收验证码"> </ft-input>
          <div
            v-if="state.canSendCaptcha"
            class="canSendCaptcha"
            icon="el-icon-s-promotion"
            :disabled="sendingCaptcha"
            @click="handleSendCaptcha"
          >
            <span class="iconfont iconfont-fabu1"></span>
            发送验证码
          </div>
          <div
            v-else
            class="canSendCaptcha"
            style="background: #3d404c; color: var(--ft-color-white); cursor: not-allowed"
          >
            {{ state.countdown }}
          </div>
        </div>
      </el-form-item>
      <el-form-item prop="captcha">
        <ft-input v-model="forgotForm.captcha" placeholder="验证码"></ft-input>
      </el-form-item>
      <el-form-item prop="newPassword">
        <el-input
          v-model="forgotForm.newPassword"
          type="password"
          placeholder="新密码(需要包含字母大小写、特殊字符、数字,至少八位)"
        ></el-input>
      </el-form-item>
      <el-form-item prop="newPasswordTwice">
        <el-input
          v-model="forgotForm.newPasswordTwice"
          type="password"
          placeholder="确认新密码"
        ></el-input>
      </el-form-item>
      <el-form-item class="login-body-button login-button">
        <el-button class="login-submit" type="primary" :loading="state.isLoading" @click="submit">
          重 置
        </el-button>
        <el-button class="register-submit login-submit" @click="callbackLogin"> 返 回 </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script setup>
import { reactive, ref, defineEmits, onMounted } from 'vue';
import { sendCaptcha, resetPassword } from '@/api/login';
import { cloneDeep } from 'lodash';
import { ElMessage } from 'element-plus';

const emits = defineEmits(['change']);
const defaultForm = {
  email: '',
  captcha: '',
  newPassword: '',
  newPasswordTwice: '',
  encrypt: ''
};
const state = reactive({
  isLoading: false,
  countdown: 0,
  sendingCaptcha: false,
  canSendCaptcha: true,
  cityOptionsProps: {
    expandTrigger: 'click',
    value: 'name',
    label: 'name'
  }
});
const validateForm = ref(null);
const forgotForm = reactive(cloneDeep(defaultForm));

const rules = reactive({
  email: [
    {
      required: true,
      message: '请输入正确格式的邮箱',
      pattern: /^([a-zA-Z0-9]+[-_.]?)+@[a-zA-Z0-9]+\.(com|cn|net)$/,
      trigger: 'blur'
    }
  ],
  captcha: [
    {
      required: true,
      message: '请填写验证码',
      trigger: 'blur'
    }
  ],
  newPassword: [
    {
      required: true,
      message: '请输入新密码',
      trigger: ['blur']
    },
    {
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入新密码'));
        } else {
          // eslint-disable-next-line no-useless-escape
          const psReg = new RegExp(
            '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@#$%^&*!])[A-Za-z\\d@#$%^&*!]{8,}$'
          );
          if (psReg.test(value)) {
            callback();
          } else {
            callback(new Error('请按要求输入'));
          }
        }
      },
      trigger: ['blur']
    }
  ],
  newPasswordTwice: [
    {
      required: true,
      message: '请输入',
      trigger: ['blur']
    },
    {
      validator: (rule, value, callback) => {
        if (!forgotForm.newPassword) {
          callback(new Error('请输入新密码!'));
        } else if (value === '') {
          callback(new Error('请输入'));
        } else if (forgotForm.newPassword !== value) {
          callback(new Error('与新密码不一致'));
        } else {
          callback();
        }
      },
      trigger: ['blur']
    }
  ]
});

const callbackLogin = () => {
  Object.assign(forgotForm, cloneDeep(defaultForm));
  emits('change', 'back');
};
const handleSendCaptcha = () => {
  validateForm.value.validateField('email');
  const reg = new RegExp(/^([a-zA-Z0-9]+[-_.]?)+@[a-zA-Z0-9]+\.(com|cn|net)$/);
  if (reg.test(forgotForm.email)) {
    state.sendingCaptcha = true;
    sendCaptcha({
      email: forgotForm.email || ''
    })
      .then((res) => {
        const { code, result, message } = res.data;
        if ([0, 200].includes(code)) {
          ElMessage.success('发送成功，请注意接收');
          state.countdown = 60;
          state.canSendCaptcha = false;
          forgotForm.encrypt = result || '';
          const interval = setInterval(() => {
            if (state.countdown > 1) {
              state.countdown -= 1;
            } else {
              state.canSendCaptcha = true;
              clearInterval(interval);
            }
          }, 1000);
        } else {
          ElMessage.error(message || '发送失败');
        }
      })
      .finally(() => {
        state.sendingCaptcha = false;
      });
  }
};
const submit = () => {
  if (!forgotForm.encrypt) {
    ElMessage.error('请先发送验证码');
    return;
  }
  validateForm.value.validate((flag) => {
    if (!flag) return;
    const params = {
      password: forgotForm.newPassword,
      email: forgotForm.email,
      captcha: forgotForm.captcha,
      encrypt: forgotForm.encrypt
    };
    resetPassword(params)
      .then((res) => {
        const { success, message } = res.data;
        if (success) {
          ElMessage.success('操作成功');
          callbackLogin();
        } else {
          ElMessage.error(message || '发送失败');
        }
      })
      .finally(() => {
        this.isLoading = false;
      });
  });
};
onMounted(() => {
  Object.assign(forgotForm, cloneDeep(defaultForm));
});
</script>
<style lang="scss" scoped>
$assets: '@img';

.canSendCaptchaContent {
  width: 100%;
  height: 42px;
}
.canSendCaptcha {
  width: 130px;
  height: 42px;
  line-height: 42px;
  text-align: center;
  background: var(--system-linear-color);
  color: var(--ft-color-white);
  cursor: pointer;
}

.login-layout {
  position: absolute;
  left: 66.6%;
  top: 50%;
  transform: translate(0, -50%);
}
.login-container,
.register-container {
  overflow: hidden;
  border-radius: 20px;
  border: 1px solid #393b4a;
  // border-image: linear-gradient(-38deg, #42405A, #524D63) 10 10;
  background: linear-gradient(180deg, #2f2e42 0%, #181a24 100%);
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
    padding-left: 10px !important;
  }
}
.register-body {
  // padding: 32px 32px;
  width: 460px;
  padding: 20px 32px;
  border-radius: 5px;
  border-top: 1px solid;
  border-bottom: 1px solid;
  border-image: linear-gradient(90deg, rgba(139, 88, 231, 0.2), #642cff, rgba(139, 88, 231, 0.2)) 10
    10 10;
  .el-form-item,
  .el-checkbox {
    margin: 0 0 15px 0;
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

.el-input {
  .el-input__inner {
    height: 40px;
  }
  .el-input-group__append {
    width: 100px;
    text-align: center;
    height: 42px;
    line-height: 42px;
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
.el-cascader:not(.is-disabled):hover .el-input__wrapper {
  cursor: pointer;
  box-shadow: none;
}
.el-cascader {
  width: 100%;
}

.el-popper.el-cascader__dropdown {
  background-color: #1f202d !important;
  color: #859094 !important;
  border: 1px solid #282e3a !important;
  // &:not(.is-disabled):hover {
  //   background: var(--system-linear-color) !important;
  // }
}
.el-cascader-node:not(.is-disabled):focus,
.el-cascader-node:not(.is-disabled):hover {
  background: var(--system-linear-color) !important;
  color: var(--ft-color-white);
  font-weight: bold;
}
.el-popper__arrow::before {
  background: #1f202d !important;
}
</style>
