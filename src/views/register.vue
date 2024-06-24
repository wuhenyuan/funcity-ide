<template>
  <div class="login-container enter-x-animation">
    <el-form
      :model="loginForm"
      :rules="rules"
      ref="validateForm"
      label-width="1em"
      class="register-body"
      :hide-required-asterisk="false"
    >
      <div class="form-title">注册申请</div>
      <el-form-item prop="username">
        <el-input
          v-model="loginForm.username"
          placeholder="用户名"
          @keyup.enter="submit"
          suffix-icon="iconfont-yonghu"
        />
      </el-form-item>
      <el-form-item prop="realname">
        <el-input v-model="loginForm.realname" placeholder="真实姓名"></el-input>
      </el-form-item>
      <el-form-item prop="phone">
        <el-input v-model="loginForm.phone" placeholder="手机号"></el-input>
      </el-form-item>
      <el-form-item prop="email">
        <el-input
          v-model="loginForm.email"
          placeholder="邮箱，后续审核结果会通过邮件通知您"
        ></el-input>
      </el-form-item>
      <el-form-item prop="company">
        <el-input v-model="loginForm.company" placeholder="单位名称"></el-input>
      </el-form-item>
      <el-form-item prop="region">
        <el-cascader
          placeholder="请选择所在城市"
          v-model="loginForm.region"
          :options="cityOptions"
          :teleported="false"
          :props="state.cityOptionsProps"
        />
        <!-- <ft-cascader
          v-model="loginForm.region"
          placeholder="请选择所在城市"
          :options="cityOptions"
          popper-class="city-cascader"
          style="width: 100%"
        ></ft-cascader> -->
      </el-form-item>
      <el-form-item class="login-body-button login-button">
        <el-button class="login-submit" type="primary" :loading="isLoading" @click="submit">
          提 交
        </el-button>
        <el-button class="register-submit login-submit" @click="callbackLogin"> 返 回 </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script setup>
import { reactive, ref, computed, defineEmits } from 'vue';
import { registerUser, isExists } from '@/api/login';
import { ElNotification } from 'element-plus';
import { allCityData } from '@/option/cityConfig';
import { cloneDeep } from 'lodash';

const emits = defineEmits(['change']);
const defaultForm = {
  username: '',
  phone: '',
  realname: '',
  email: '',
  company: '',
  region: ''
};
const state = reactive({
  systemName: 'FunCityIDE平台',
  footerMsg: '广州凡拓数字创意科技股份有限公司版权所有©1997-2023',
  passType: 'password',
  passIcon: 'iconfont-biyanjing',
  rememberActive: false,
  isLoading: false,
  loadingInstance: null,
  btnState: '',
  cityOptionsProps: {
    expandTrigger: 'click',
    value: 'name',
    label: 'name'
  }
});
const validateForm = ref(null);
let loginForm = reactive(cloneDeep(defaultForm));
const validateMethod = {
  async validateUsername(rule, value, callback) {
    const pattern = /^[a-zA-Z0-9_]{6,20}$/;
    if (pattern.test(value)) {
      const data = await isExists({ username: value }).then((res) => res.data);
      if (data.success) callback();
      else callback(new Error(data.message));
    } else {
      callback();
    }
  },
  async validatePhone(rule, value, callback) {
    const pattern = /^1[3456789]\d{9}$/;
    if (pattern.test(value)) {
      const data = await isExists({ phone: value }).then((res) => res.data);
      if (data.success) callback();
      else callback(new Error(data.message));
    } else {
      callback();
    }
  },
  async validateEmail(rule, value, callback) {
    const pattern = /^([a-zA-Z0-9]+[-_.]?)+@[a-zA-Z0-9]+\.(com|cn|net)$/;
    if (pattern.test(value)) {
      const data = await isExists({ email: value }).then((res) => res.data);
      if (data.success) callback();
      else callback(new Error(data.message));
    } else {
      callback();
    }
  }
};

const rules = reactive({
  username: [
    {
      required: true,
      message: '用户名不能为空',
      trigger: 'blur'
    },
    {
      required: true,
      message: '用户名允许字母数字下划线，长度6-20字节',
      trigger: 'blur',
      pattern: /^[a-zA-Z0-9_]{6,20}$/
    },
    { validator: validateMethod.validateUsername, trigger: 'blur' }
  ],
  realname: [
    {
      required: true,
      message: '请输入正确格式的姓名',
      pattern: /^[\u4e00-\u9fa5]{2,4}$/,
      trigger: 'blur'
    }
  ],
  phone: [
    {
      required: true,
      message: '请输入正确格式的手机号',
      pattern: /^1[3456789]\d{9}$/,
      trigger: 'blur'
    },
    { validator: validateMethod.validatePhone, trigger: 'blur' }
  ],
  email: [
    {
      required: true,
      message: '请输入正确格式的邮箱',
      pattern: /^([a-zA-Z0-9]+[-_.]?)+@[a-zA-Z0-9]+\.(com|cn|net)$/,
      trigger: 'blur'
    },
    { validator: validateMethod.validateEmail, trigger: 'blur' }
  ],
  company: [
    {
      required: true,
      message: '公司名称不能为空',
      trigger: 'blur'
    }
  ],
  region: [
    {
      required: true,
      message: '所在城市不能为空',
      trigger: 'blur'
    }
  ]
});
const cityOptions = computed(() => {
  return allCityData.map((item) => {
    return { ...item, children: item.isMunicipality ? [] : item.children };
  });
});

const setInit = () => {
  loginForm = { ...cloneDeep(defaultForm) };
};
const callbackLogin = () => {
  emits('change', 'back');
};
const submit = () => {
  validateForm.value.validate((flag) => {
    if (!flag) return;
    const params = {
      ...loginForm,
      region: loginForm.region.join('/')
    };
    registerUser(params)
      .then((res) => {
        const { success, message } = res.data;
        if (success) {
          ElNotification({
            title: '',
            message: '申请提交成功，审核结果会通过你预留的邮件的方式通知您！',
            customClass: 'el-notification-custom',
            position: 'bottom-right',
            duration: 5000 // 显示时间, 毫秒。设为 0 则不会自动关闭
          });
          setInit();
          callbackLogin();
        } else {
          ElNotification({
            title: '',
            message: `申请提交失败，${message}`,
            customClass: 'el-notification-custom',
            position: 'bottom-right',
            duration: 5000 // 显示时间, 毫秒。设为 0 则不会自动关闭
          });
        }
      })
      .finally(() => {
        callbackLogin();
      });
  });
};
</script>
<style lang="scss" scoped>
$assets: '@img';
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
  color: #fff;
  font-weight: bold;
}
.el-popper__arrow::before {
  background: #1f202d !important;
}
</style>
