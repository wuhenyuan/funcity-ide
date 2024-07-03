/*
 * @Author: Su
 * @Date: 2023-12-14 15:58:39
 * @LastEditTime: 2024-06-14 14:36:30
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\utils\loading.js
 */
import LoadingBar from '@/assets/images/loading/LoadingBar.png';
import loadBarBg from '@/assets/images/loading/progress1.png';

export default class LoadingController {
  constructor(data) {
    const removeNode = document.getElementById(`custom-loading`);
    if (removeNode) {
      document.getElementsByTagName('body')[0].removeChild(removeNode);
    }
    if (this.interval) {
      window.clearInterval(this.interval);
    }
    this.loadingElement = document.createElement('div');
    this.progressElement = document.createElement('div');
    this.progressBarBoxElement = document.createElement('div');
    this.progressBarElement = document.createElement('div');
    this.loadingElement.style.display = 'none';
    this.loadingElement.className = 'custom-loading';
    this.progressElement.className = 'custom-loading-text';
    this.progressBarBoxElement.className = 'custom-loading-bar-box';
    this.progressBarElement.className = 'custom-loading-bar';
    this.loadingElement.appendChild(this.progressElement);
    this.loadingElement.appendChild(this.progressBarBoxElement);
    this.progressBarBoxElement.appendChild(this.progressBarElement);
    document.body.appendChild(this.loadingElement);
    // loading进度
    this.loadNum = data?.num || 0;
    // loading 步数
    this.loadStep = data?.step || 1;
    // 进度
    this.progress = 0;
    // loading结束
    this.endProcess = data?.end || 100;
    this.interval = null;
    this.initStyle();
  }

  initStyle() {
    this.loadingElement.style.width = '100%';
    this.loadingElement.style.height = '100%';
    this.loadingElement.style.backgroundColor = 'rgba(0, 0, 0, 0.3)';
    this.loadingElement.style.backgroundImage = `url(${LoadingBar})`;
    this.loadingElement.style.backgroundSize = '823px 150px';
    this.loadingElement.style.backgroundPosition = 'center';
    this.loadingElement.style.position = 'fixed';
    this.loadingElement.style.top = '0';
    this.loadingElement.style.left = '0';
    this.loadingElement.style.zIndex = '1';

    this.progressElement.style.position = 'absolute';
    this.progressElement.style.top = '44%';
    this.progressElement.style.left = '50%';
    this.progressElement.style.transform = 'translateX(-50%)';
    this.progressElement.style.textShadow = '0 0 10px #00fced';
    this.progressElement.style.fontSize = '24px';
    this.progressElement.style.color = '#fff';
    this.progressElement.style.fontFamily = '优设标题黑';

    this.progressBarBoxElement.style.position = 'absolute';
    this.progressBarBoxElement.style.overflow = 'hidden';
    this.progressBarBoxElement.style.top = '73px';
    this.progressBarBoxElement.style.left = '228px';
    this.progressBarBoxElement.style.width = '365px';
    this.progressBarBoxElement.style.height = '14px';
    this.progressBarBoxElement.style.top = 'calc(50% - 14px / 2)';
    this.progressBarBoxElement.style.left = 'calc(50% - 365px / 2)';

    this.progressBarElement.style.width = '100%';
    this.progressBarElement.style.height = '100%';
    this.progressBarElement.style.backgroundImage = `url(${loadBarBg})`;
    this.progressBarElement.style.backgroundSize = 'cover';
    this.progressBarElement.style.backgroundRepeat = 'no-repeat';
    this.progressBarElement.style.backgroundPosition = 'center';
    this.progressBarElement.style.transition = 'transform 0.8s linear';
  }

  showLoading(progress, showProgress = true) {
    this.loadNum = progress || this.loadNum;
    this.loadingElement.style.display = 'block';
    if (showProgress && progress <= 100) {
      this.startProgress();
    }
    if (progress >= 100) {
      setTimeout(() => {
        this.hideLoading();
      }, 1000);
    }
  }

  hideLoading() {
    this.stopProgress();
    setTimeout(() => {
      this.interval = null;
      this.loadNum = 0;
      this.progress = 0;
      clearInterval(this.interval);
      this.loadingElement.style.display = 'none';
      const removeNode = document.getElementById(`custom-loading`);
      if (removeNode) {
        document.getElementsByTagName('body')[0].removeChild(removeNode);
      }
    }, 100);
  }

  updateProgress(value) {
    this.progressBarElement.style.width = `${value}%`;
    this.progressElement.innerText = `${value}%`;
  }

  startProgress() {
    this.interval = setInterval(() => {
      try {
        if (this.progress < this.loadNum) {
          this.progress += this.loadStep;
          this.updateProgress(this.progress);
        }
      } catch {
        console.error('loading失败');
      }
    }, 10);
  }

  stopProgress() {
    this.updateProgress(100);
    window.clearInterval(this.interval);
  }
}
