/* eslint-disable import/prefer-default-export */
import router from '@/router';

// 根据请求信息指定跳转页面
const codeMap = {
  401: '/login',
  946: '/linkLoseEfficacy',
  983: '/expired'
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
