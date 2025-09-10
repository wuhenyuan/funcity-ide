import { ElMessageBox } from 'element-plus';
import { getVisualAssetUsedSize } from '@/api/build';

const { VITE_APP_WEBSITE_PAY } = getAllEnv();

// 用户角色
export const userRole = {
  企业版: 0,
  专业版: 1,
  标准版: 2,
  城市内部角色: 3,
  免费角色: 4,
  城市管理员: 5
};
/**
 * 卡点提示
 */
export const roleEquitiesMessage = (
  info = {
    msg: '您的会员权益不足，请前往升级！',
    btn: '立即升级',
    cancelBtn: '取消'
  },
  cancel = () => {}
) => {
  return ElMessageBox.alert(`<div>${info.msg}</div>`, '提示', {
    showCancelButton: true,
    distinguishCancelAndClose: true,
    confirmButtonText: `${info.btn}`,
    cancelButtonText: `${info.cancelBtn}`,
    type: 'warning',
    dangerouslyUseHTMLString: true,
    beforeClose: (action, instance, done) => {
      if (action === 'confirm') {
        if (VITE_APP_WEBSITE_PAY) window.open(VITE_APP_WEBSITE_PAY);
      } else if (action === 'cancel' && info.cancelBtn === '切换免费效果模版') {
        cancel();
      }
      done();
    }
  }).catch(() => {});
};

export const getUsedSize = () => {
  return getVisualAssetUsedSize('City').then((res) => {
    const resData = res.data;
    let data = null;
    if ([0, 200].includes(resData.code)) {
      data = { useSize: resData.result.useSize, totalSize: resData.result.size };
    }
    return data;
  });
};
