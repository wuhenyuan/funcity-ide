/*
 * @Author: Su
 * @Date: 2022-05-25 17:34:25
 * @LastEditTime: 2022-05-25 17:34:29
 * @LastEditors: su
 * @Description:
 * @FilePath: \nanhai_constructionIOC\postcss.config.js
 */
module.exports = {
  plugins: {
    autoprefixer: {
      overrideBrowserslist: [
        'Android 4.1',
        'iOS 7.1',
        'Chrome > 31',
        'ff > 31',
        'ie >= 8',
        'last 10 versions' // 所有主流浏览器最近10版本用
      ],
      grid: true
    },
    'postcss-pxtorem': {
      rootValue: 192,
      propList: ['*'],
      unitPrecision: 5
    }
  }
};
