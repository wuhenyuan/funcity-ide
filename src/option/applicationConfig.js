import { ElMessageBox } from 'element-plus';
import { getVisualAssetUsedSize } from '@/api/build';

const { VITE_APP_WEBSITE_PAY } = process.env;
/**
 * 卡点提示
 */
export const roleEquitiesMessage = (
  info = { msg: '您的会员权益不足，请前往升级！', btn: '立即升级' }
) => {
  return ElMessageBox.alert(`<div>${info.msg}</div>`, '提示', {
    confirmButtonText: `${info.btn}`,
    cancelButtonText: '取消',
    type: 'warning',
    dangerouslyUseHTMLString: true
  })
    .then(() => {
      if (VITE_APP_WEBSITE_PAY) window.open(VITE_APP_WEBSITE_PAY);
    })
    .catch(() => {});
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
