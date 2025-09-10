/* eslint-disable import/prefer-default-export */
import router from '@/router';

// 根据请求信息指定跳转页面
const codeMap = {
  401: '/', // 未登录 跳转登录页面
  946: '/linkLoseEfficacy', // 链接失效
  983: '/expired' // VIP会员已到期 续费页面
};

export function redirectByCode(code) {
  if (codeMap[code]) {
    const path = codeMap[code] || '/';
    router.replace({
      path,
      query: {
        // eslint-disable-next-line no-undef
        redirect: router.currentRoute.fullPath
      }
    });
  }
}
