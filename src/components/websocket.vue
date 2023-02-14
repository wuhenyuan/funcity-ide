<!--
 * @Author: Su
 * @Date: 2022-09-28 11:57:59
 * @LastEditTime: 2022-09-28 11:58:07
 * @LastEditors: su
 * @Description: 
 * @FilePath: \vue3_vite_template\src\components\websocket.vue
-->

<script setup>
import { onBeforeUnmount, onMounted, provide, ref, watch } from 'vue';
import Websocketconfig from '@/utils/websocket';

const websocket = new Websocketconfig({ src: `` });
// 发送数据
const websocketSend = ref(null);
provide('websocketSend', websocketSend);
// 接收数据
const websocketMess = ref(null);
provide('websocketMess', websocketMess);

watch(
  () => websocketSend.value,
  (n) => {
    // 关闭
    if (n === 'close') websocket.onclose();
    websocket.handdleSendMsg(JSON.stringify(n));
  }
);
onMounted(() => {
  websocket.ws.onmessage = (res) => {
    // console.log('接收socket信息', res);
    websocketMess.value = res;
  };
});
onBeforeUnmount(() => {
  websocket.onclose();
});
</script>

<style></style>
