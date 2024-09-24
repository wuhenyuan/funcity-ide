/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable consistent-return */
/*
 * @Author: Su
 * @Date: 2022-07-18 11:12:49
 * @LastEditTime: 2023-02-10 09:46:26
 * @LastEditors: su
 * @Description:
 * @FilePath: \vue3_vite_template\src\utils\websocket.js
 */
import { getToken } from '@/utils/auth';
import { ElNotification } from 'element-plus';
import audioUrl from '@/assets/video/embedAudio.mp3';
import { getZipFile } from '@/api/asset';
import { downloadBlob } from '@/utils/file';

export default class Websocketconfig {
  constructor(data) {
    this.limitConnect = 3; // 断线重连次数
    this.timeConnect = 0;
    this.longConnect = data?.longConnect || false;
    this.websocketServerUrl = data.src || '';
    this.token = data.token || getToken();
    if (data.initLoad) this.localSocket();
    // 监听页面关闭---仅针对PC端
    window.addEventListener('beforeunload', () => {
      this.onclose();
    });
  }

  // 重连
  reconnect(callback) {
    const _this = this;
    // lockReconnect加锁，防止onclose、onerror两次重连
    if (this.limitConnect > 0) {
      if (localStorage.getItem('lockReconnect') !== true) {
        localStorage.setItem('lockReconnect', 1);
        // 长连接的话就不用减这个值，不然到0之后就不再连接
        if (!this.longConnect) {
          this.limitConnect -= 1;
        }
        this.timeConnect += 1;
        console.log(`第${this.timeConnect}次重连`);
        // 如果超过10次,则取消重连
        if (this.timeConnect > 10) return;
        // 进行重连
        setTimeout(function () {
          _this.localSocket(callback);
          localStorage.removeItem('lockReconnect');
        }, 2000);
      }
    } else {
      console.log('TCP连接已超时');
    }
  }

  // eslint-disable-next-line sonarjs/cognitive-complexity
  localSocket(callback, errorback) {
    const that = this;
    const pattern = /^ws[s]?:\/\/([\w-]+\.)+[\w-]+([\w\-\\.,@?^=%&:/~\\+#]*[\w\-\\@?^=%&/~\\+#])/;
    if (!pattern.test(this.websocketServerUrl)) return false;
    if ('WebSocket' in window && this.websocketServerUrl) {
      that.ws = new WebSocket(this.websocketServerUrl);
      that.ws.onopen = that.onopen();
      that.ws.onmessage = (msg) => {
        // console.log(msg, 'message=========');
        const receivedMsg = JSON.parse(msg.data);
        if (callback) callback(receivedMsg);
      };
      that.ws.onopen = () => {
        console.log('加入连接成功：', this.websocketServerUrl);
        if (errorback) errorback();
      };
      that.ws.onclose = () => {
        that.socketOpen = null;
        // 关闭 websocket
        console.info('连接已关闭...');
        if (that.longConnect) {
          console.log('长连接类型，准备重新连接...');
          that.reconnect(callback);
        }
      };
      that.ws.onerror = () => {
        console.log('数据重连中...');
        if (errorback) errorback('error');
        if (this.limitConnect > 0) {
          that.reconnect(callback);
        } else {
          that.ws.close();
        }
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
    if (this.ws) this.ws.close();
  }

  sendMsg(msg) {
    const that = this;
    if (that.ws && that.ws.readyState === 1) {
      that.ws.send(JSON.stringify(msg));
      // console.log('发送信息', that.ws, msg);
    }
  }
}

export const systemNotice = (isOpen) => {
  let noticeWebsocket = null;
  const webSocketNotice = new Map();
  if (!isOpen) {
    if (noticeWebsocket) noticeWebsocket.onclose();
    webSocketNotice.clear();
    return;
  }
  const { BASE_URL } = process.env;
  const token = getToken();
  let timer = null;
  // 系统公告处理
  const receivedMsg = (info) => {
    let title = '系统公告';
    // 导出导出信息处理 2.导入完成3.导出完成   1:系统公告
    const { id, type } = info || {};
    if (type === 1 && webSocketNotice.get(id)) return;
    if (type === 1) {
      webSocketNotice.set(id, info);
    } else if (type === 2) {
      title = '导入成功';
      window?.importDiaplayCallback?.();
    } else if (type === 3) {
      title = '导出成功';
    }
    ElNotification({
      duration: type !== 1 ? 6000 : 0,
      dangerouslyUseHTMLString: true,
      message: `<div>
              <embed height="1" width="1" src="${audioUrl}" style="position: absolute;">
              <div style="color: #555c75; font-size: 16px; font-weight: 600"><i class="audio_icon"></i>${title}</div>
              <span >${info.text}</span>
            </div>`,
      position: 'bottom-right',
      customClass: 'el-notification-custom',
      onClose: () => {
        if (type === 1) {
          if (noticeWebsocket)
            noticeWebsocket.sendMsg({
              id: info.id,
              Operation: '收到'
            });
          webSocketNotice.delete(info.id);
        } else if (type === 3 && window.exportData) {
          const { url, exportFileName } = window.exportData;
          getZipFile(url).then((file) => {
            downloadBlob(file.data, exportFileName);
            window.exportData = null;
          });
        }
      }
    });
  };
  clearTimeout(timer);
  timer = setTimeout(() => {
    function replaceHttpsWithWs(inputString) {
      return inputString.replace(/http:/g, 'ws:').replace(/https:/g, 'wss:');
    }
    const url = replaceHttpsWithWs(BASE_URL);
    const pathname = url.startsWith('ws:') ? '/bi-system' : '';
    noticeWebsocket = new Websocketconfig({
      src: `${url}${pathname}/webSocket?auth=${token}`
    });
    // 注册接收数据⽅法
    if (noticeWebsocket) noticeWebsocket.localSocket(receivedMsg);
  }, 5000);
};

window.addEventListener('reload', () => {
  console.log('%c [ reload ]-200', 'font-size:13px; background:#0e004f; color:#524493;');
});
