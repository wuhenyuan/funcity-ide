<template>
  <el-dialog
    class="payment-dialog"
    width="30%"
    destroy-on-close
    center
    :close-on-click-modal="false"
    title="购买城市"
    top="32vh"
    @close="order.stopPolling"
  >
    <div class="flex">
      <span class="dialog-label">付款方式：</span>
      <div
        v-for="item in state.typeList"
        :key="item.label"
        :class="[`pay-type ${state.payForm.type === item.value ? 'active' : ''}`]"
        @click="handleChangeType(item)"
      >
        <img :src="item.src" alt="" />
        <span v-if="item.label" class="list-item">{{ item.label }}</span>
      </div>
    </div>
    <div class="flex amount-area">
      <span>应付金额：</span>
      <span class="amount">
        ￥{{
          typeof state.payForm.amount === 'number'
            ? new Intl.NumberFormat('ja-JP').format(state.payForm.amount)
            : '计算中...'
        }}
      </span>
    </div>
    <div ref="purchaseAgreement" class="flex fs-12 purchase">
      <el-checkbox v-model="state.payForm.agree" />
      我已阅读并同意遵守
      <a href="/agree" target="_blank" class="purchase-agreement">《购买协议》</a>
    </div>
    <slot name="footer">
      <div class="footer">
        <el-button class="skip" @click="emit('closeDialog')">取消</el-button>
        <el-button class="purple buy-button" type="primary" @click="handleShowCodePay">
          购买
        </el-button>
      </div>
    </slot>
    <el-dialog
      v-model="state.showCodePay"
      class="code-pay"
      destroy-on-close
      center
      :modal="false"
      width="310px"
      :close-on-click-modal="false"
      :title="`${state.payForm.type === 'wechat' ? '微信' : '支付宝'}扫码支付`"
      @close="order.stopPolling"
    >
      <div class="code-pay-content">
        <span class="notice">
          {{ `请使用${state.payForm.type === 'wechat' ? '微信' : '支付宝'}扫一扫下方二维码支付` }}
        </span>
        <div class="qr-code">
          <canvas class="qr-code-canvas" />
        </div>
        <div class="pay-button-area">
          <el-button class="change-pay-type" @click="cancelPay">使用其他方式支付 </el-button>
          <el-button class="purple is-finished" type="primary" @click="handleBuy">
            完成支付
          </el-button>
        </div>
      </div>
    </el-dialog>
  </el-dialog>
</template>

<script setup>
import { defineEmits, defineProps, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { useStore } from 'vuex';
import wechat from '@/assets/images/icon/wechat-payment.png';
import alipay from '@/assets/images/icon/alipay-new.png';
import { createOrder, getNotPurchaseArea, getPayCode, getWxCode, pollPay } from '@/api/build';
import { getDateTimeToString } from '@/utils/util';
import { ElMessage } from 'element-plus';
// eslint-disable-next-line import/no-extraneous-dependencies
import QRCode from 'qrcode';

const store = useStore();
const props = defineProps({
  sceneId: {
    type: String,
    default: ''
  },
  notPurchaseArea: {
    type: Array,
    default: () => []
  },
  amount: {
    type: null,
    default: '-'
  }
});
const purchaseAgreement = ref(null);

const state = reactive({
  payForm: {
    type: 'wechat',
    amount: '计算中...',
    agree: false
  },
  typeList: [
    { label: '微信支付', value: 'wechat', src: wechat },
    { label: '支付宝', value: 'alipay', src: alipay }
  ],
  showCodePay: false,
  notPurchaseArea: [],
  intervalId: null,
  orderNumber: null
});

const emit = defineEmits(['pay', 'close']);

const order = {
  generateQRCode: (qrcodeValue) => {
    const canvas = document.querySelector('.qr-code-canvas');
    if (!state.orderNumber || !qrcodeValue) {
      ElMessage.error('订单创建失败，请联系管理员！');
      return;
    }
    order.startPolling();
    QRCode.toCanvas(canvas, qrcodeValue, {
      width: 145,
      height: 145,
      color: {
        dark: 'var(--ft-color-black)', // 二维码线条颜色
        light: 'var(--ft-color-white)' // 二维码背景颜色
      }
    });
  },
  // 查询订单状态
  fetchData(orderNumber, handMovement = false) {
    pollPay(orderNumber)
      .then((res) => {
        const { success, result } = res.data;
        if (!success) {
          order.stopPolling();
          return;
        }
        if (result.status === 2 && handMovement) {
          ElMessage.info('正在支付中，请稍等...');
        } else if (result.status === 3) {
          order.stopPolling();
          state.showCodePay = false;
          ElMessage.success('支付成功');
          window.location.reload();
        } else if (result.status === 4) {
          state.showCodePay = false;
          ElMessage.warning('订单已取消，请重新购买');
          order.stopPolling();
        }
      })
      .catch((e) => {
        this.stopPolling();
        ElMessage.error(e);
      });
  },
  // 停止轮询
  stopPolling() {
    if (state.intervalId) {
      clearInterval(state.intervalId); // 清除轮询
      state.intervalId = null; // 重置 intervalId
      state.showCodePay = false;
    }
  },
  // 轮询订单接口
  startPolling() {
    state.intervalId = setInterval(() => {
      order.fetchData(state.orderNumber); // 每次轮询时调用接口
    }, 2000); // 轮询间隔时间（2秒）
  },
  getWxPayCode: () => {
    const query = {
      _t: getDateTimeToString(),
      payChannelId: 1,
      wayTrade: 'NATIVE',
      orderNo: state.orderNumber
    };
    getWxCode(query).then((res) => {
      const { result, success, message } = res.data;
      if (!success) {
        ElMessage.error(message);
      } else {
        setTimeout(() => {
          order.generateQRCode(result);
        }, 0);
      }
    });
    state.showCodePay = true;
  },
  handleZfbPay: () => {
    const query = {
      payChannelId: 1,
      wayTrade: 'PAGE',
      orderNo: state.orderNumber
    };
    getPayCode(query).then((res) => {
      const { result, success } = res.data;
      if (!success) {
        ElMessage.error('订单生成错误，请联系管理员');
        // return;
      } else {
        const divForm = document.getElementsByTagName('divform');
        if (divForm.length) {
          document.body.removeChild(divForm[0]);
        }
        const div = document.createElement('divform');
        div.innerHTML = result;
        document.body.appendChild(div);
        document.getElementById('_alipaysubmit_').submit();
      }
    });
  }
};

const cancelPay = () => {
  state.showCodePay = false;
  order.stopPolling();
};

const handleBuy = () => {
  order.fetchData(state.orderNumber, true);
};

const handleShowCodePay = () => {
  if (!state.payForm.agree) {
    purchaseAgreement.value.classList.add('shake');
    setTimeout(() => {
      purchaseAgreement.value.classList.remove('shake');
    }, 1000);
  } else {
    purchaseAgreement.value.classList.remove('shake');
    const cityPricePlanIds = [];
    state.notPurchaseArea.forEach((item) => {
      cityPricePlanIds.push(item.planId);
    });
    // 创建订单
    createOrder({ cityPricePlanIds }).then((res) => {
      const { code, result } = res.data;
      if (code !== 200) return;
      state.orderNumber = result;
      // eslint-disable-next-line no-unused-expressions
      state.payForm.type === 'wechat' ? order.getWxPayCode() : order.handleZfbPay();
    });
  }
};

const handleChangeType = (item) => {
  state.payForm.type = item.value;
};
onMounted(() => {
  if (props.sceneId) {
    state.payForm.amount = props.amount;
    state.notPurchaseArea = props.notPurchaseArea;
  } else {
    getNotPurchaseArea(store.state.active.sceneId).then((res) => {
      const { result, code } = res.data;
      if (code === 200) {
        state.notPurchaseArea = result.notPurchaseCityArea;
        state.payForm.amount = result.notPurchaseTotalPrice;
      }
    });
  }
});
onBeforeUnmount(() => {
  order.stopPolling();
});
</script>

<style lang="scss">
.payment-dialog {
  border-radius: 5px;
  .el-checkbox .el-checkbox__inner {
    border-color: #8b58e7 !important;
  }
  .el-dialog__header {
    width: 100%;
    box-sizing: border-box;
    border-bottom: 1px solid #3e4049;
    text-align: left;
    padding: 10px 20px;
    .el-dialog__title {
      color: var(--ft-color-white) !important;
    }
    .el-dialog__headerbtn {
      width: 45px;
      height: 45px;
      top: 0;
      right: 4px;
    }
  }
  .el-dialog__body {
    padding: 20px;
    .dialog-label {
      line-height: 45px;
    }
    img {
      padding: 10px;
    }
    .pay-type {
      width: 110px;
      height: 45px;
      border-radius: 4px;
      border: 1px solid rgba(54, 55, 57);
      line-height: 45px;
      font-size: 12px;
      font-weight: 600;
      background: rgba(28, 30, 37, 1);
      color: rgba(137, 137, 138);
      justify-items: center;
      display: flex;
      align-items: center;
      margin-bottom: 13px;
      cursor: pointer;
      position: relative;
      margin-right: 12px;
    }
    .active {
      border: 1px solid #8b58e7;
      color: var(--ft-color-white);
    }
    .amount-area {
      line-height: 35px;
      .amount {
        color: #8b58e7;
        font-weight: bold;
        font-size: 18px;
      }
    }
    .el-checkbox {
      margin-right: 0.5em;
    }
    .purchase {
      line-height: 32px;
      margin-top: 1em;
    }
    .purchase-agreement:hover {
      text-decoration: underline;
    }
  }
  .footer {
    display: flex;
    justify-content: flex-end;
    .el-checkbox__input.is-checked + .el-checkbox__label {
      border: 1px solid #642cff;
    }
    .el-button {
      width: 72px;
      height: 32px;
      border-radius: 4px;
      font-size: 12px;
      color: var(--ft-color-white);
      letter-spacing: 0.2px;
      border-color: transparent;
    }
    .buy-button:hover {
      opacity: 0.8;
    }
    .skip {
      background: hsla(0, 0%, 100%, 0.08);
      &:hover {
        opacity: 0.8;
      }
    }
  }
  .shake {
    animation: shake 0.5s;
  }

  @keyframes shake {
    0% {
      transform: translateX(1px);
    }
    10% {
      transform: translateX(-1px);
    }
    20% {
      transform: translateX(-3px);
    }
    30% {
      transform: translateX(3px);
    }
    40% {
      transform: translateX(1px);
    }
    50% {
      transform: translateX(-1px);
    }
    60% {
      transform: translateX(-3px);
    }
    70% {
      transform: translateX(3px);
    }
    80% {
      transform: translateX(-1px);
    }
    90% {
      transform: translateX(1px);
    }
    100% {
      transform: translateX(1px);
    }
  }
  .code-pay {
    height: 310px;
    margin-top: calc(50vh - 155px);
    border-radius: 18px;
    .el-dialog__header {
      border-radius: 18px 18px 0 0;
      background: rgba(37, 38, 41);
      border: none;
    }
    .el-dialog__body {
      background: rgba(37, 38, 41);
      padding: 0 6px 6px;
      border-radius: 0 0 18px 18px;
      .code-pay-content {
        width: 100%;
        height: 100%;
        background: rgb(28, 30, 37);
        border-radius: 0 0 18px 18px;
      }
    }
    .notice {
      display: inline-block;
      text-align: center;
      width: 100%;
      line-height: 40px;
    }
    .qr-code {
      width: fit-content;
      height: fit-content;
      margin: 15px auto;
      canvas {
        margin: 0 auto;
      }
    }
    .pay-button-area {
      display: flex;
      justify-content: center;
      .el-button {
        border-radius: 4px;
        font-size: 14px;
        color: var(--ft-color-white);
        letter-spacing: 0.2px;
        border-color: transparent;
        padding: 0 15px;
      }
      .change-pay-type {
        background-color: rgba(46, 47, 49);
        &:hover {
          opacity: 0.9;
        }
      }
    }
  }
}
</style>
