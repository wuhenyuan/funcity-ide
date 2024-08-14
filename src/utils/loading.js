/*
 * @Author: Su
 * @Date: 2023-12-14 15:58:39
 * @LastEditTime: 2024-06-14 14:36:30
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\utils\loading.js
 */

export default class LoadingController {
  constructor(data) {
    // loading进度
    this.loadNum = data?.num || 0;
    // loading 步数
    this.loadStep = data?.step || 1;
    // 进度
    this.progress = 0;
    // loading结束
    this.endProcess = data?.end || 100;
    // 是否显示loading文字进度 默认隐藏百分比文字
    this.showLoadText = data?.showText || false;
    this.interval = null;
    this.loadingEle = null;
    this.progressBarElement = null;
  }

  showLoading(progress, showProgress = true) {
    this.loadingEle = document.getElementById(`custom-loading`);
    this.progressBarElement = document.getElementById(`custom-loading-bar`);
    this.loadNum = progress || this.loadNum;
    this.loadingEle.style.display = 'block';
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
      if (this.loadingEle) {
        this.loadingEle.style.display = 'none';
        // document.getElementsByTagName('body')[0].removeChild(removeNode);
      }
    }, 100);
  }

  updateProgress(value) {
    this.progressBarElement.style.width = `calc(${value}% - 8px)`;
    if (this.showLoadText) this.progressElement.innerText = `${value}%`;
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
