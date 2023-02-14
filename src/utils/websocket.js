/*
 * @Author: Su
 * @Date: 2022-07-18 11:12:49
 * @LastEditTime: 2023-02-10 09:46:26
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\utils\websocket.js
 */
export default class Websocketconfig {
  constructor(data) {
    this.limitConnect = 0; // 断线重连次数
    this.timeConnect = 0;
    this.websocketServerUrl = data.src || '';
    this.localSocket();
    // 监听页面关闭---仅针对PC端
    window.addEventListener('beforeunload', () => {
      this.onclose();
    });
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
    if ('WebSocket' in window && this.websocketServerUrl) {
      that.ws = new WebSocket(this.websocketServerUrl);
      that.ws.onopen = that.onopen();
      // that.ws.onmessage = that.handdlegetMsg();
      that.ws.onopen = () => {
        console.log('join in onopen', this.websocketServerUrl);
      };
      that.ws.onclose = () => {
        that.socketOpen = null;
        // 关闭 websocket
        console.info('连接已关闭...');
        that.reconnect();
      };
      that.ws.onerror = () => {
        console.log('数据重连中...');
        that.reconnect();
      };
    } else {
      // 浏览器不支持 WebSocket
      alert('您的浏览器不支持 WebSocket!');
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
}
