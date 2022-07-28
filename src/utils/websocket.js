/*
 * @Author: Su
 * @Date: 2022-07-18 11:12:49
 * @LastEditTime: 2022-07-27 15:03:02
 * @LastEditors: su
 * @Description:
 * @FilePath: \yancheng_factory\src\utils\websocket.js
 */
import { websocketServerUrl } from '@/config/index';
import { ElMessage } from 'element-plus';

export default class Websocketconfig {
  constructor() {
    this.localSocket();
    this.limitConnect = 0; // 断线重连次数
    this.timeConnect = 0;
  }

  // 重连
  reconnect() {
    // lockReconnect加锁，防止onclose、onerror两次重连
    if (this.limitConnect > 0) {
      if (localStorage.getItem('lockReconnect') !== true) {
        localStorage.setItem('lockReconnect', 1);
        this.limitConnect -= 1;
        this.timeConnect += 1;
        console.log(`第${this.timeConnect}次重连`);
        // 进行重连
        setTimeout(function () {
          this.localSocket();
          localStorage.removeItem('lockReconnect');
        }, 2000);
      }
    } else {
      console.log('TCP连接已超时');
    }
  }

  localSocket() {
    const that = this;
    if ('WebSocket' in window) {
      that.ws = new WebSocket(websocketServerUrl);
      that.ws.onopen = that.onopen();
      // that.ws.onmessage = that.handdlegetMsg();
      that.ws.onopen = () => {
        console.log('join in onopen', websocketServerUrl);
      };
      that.ws.onclose = () => {
        that.socketOpen = null;
        // 关闭 websocket
        console.info('连接已关闭...');
        setTimeout(() => {
          that.localSocket();
        }, 2000);
      };
      that.ws.onerror = () => {
        console.log('数据重连中...');
        that.localSocket();
      };
    } else {
      // 浏览器不支持 WebSocket
      ElMessage.warning('您的浏览器不支持 WebSocket!');
    }
  }

  onopen() {
    this.socketOpen = 'open';
  }

  onclose() {
    this.ws.close();
  }

  handdleSendMsg(msg) {
    const that = this;
    if (that.ws && that.ws.readyState === 1) {
      that.ws.send(msg);
      // console.log('发送信息', that.ws, msg);
    }
  }

  // handdlegetMsg() {
  //   const that = this;
  //   if (that.ws && that.ws.readyState === 1) {
  //     that.ws.onmessage = (res) => {
  //       const redata = JSON.parse(res.data);
  //       // console.log('收到服务器内容', redata, redata.message);
  //     };
  //   }
  // }
}
