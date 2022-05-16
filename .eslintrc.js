/*
 * @Author: your name
 * @Date: 2021-04-22 18:00:11
 * @LastEditTime: 2022-05-16 15:51:05
 * @LastEditors: xjh
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\.eslintrc.js
 */
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'plugin:vue/essential',
    'airbnb-base',
    'plugin:prettier/recommended',
    'plugin:sonarjs/recommended',
    'plugin:prettier/recommended'
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module'
  },
  plugins: ['vue', 'sonarjs', 'prettier'],
  rules: {
    'vue/no-multiple-template-root': 'off',
    'no-underscore-dangle': 'off',
    'prettier/prettier': 'error',
    'arrow-body-style': 'off',
    'prefer-arrow-callback': 'off'
  },
  settings: {
    'import/resolver': {
      typescript: {},
      alias: {
        map: [['@', './src']],
        extensions: ['.ts', '.js', '.jsx', '.json', '.vue']
      }
    }
  }
};
