/*
 * @Author: your name
 * @Date: 2021-04-22 18:00:11
 * @LastEditTime: 2023-12-04 17:59:19
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\.eslintrc.js
 */
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'plugin:vue/vue3-recommended',
    'airbnb-base',
    'plugin:prettier/recommended',
    'plugin:sonarjs/recommended',
    'plugin:prettier/recommended'
  ],

  parser: 'vue-eslint-parser',

  parserOptions: {
    parser: '@babel/eslint-parser',
    requireConfigFile: false, // 不需要单独 babel 配置文件
    ecmaVersion: 12,
    sourceType: 'module'
  },
  plugins: ['vue', 'sonarjs', 'prettier'],
  rules: {
    'vue/no-multiple-template-root': 'off',
    'no-underscore-dangle': 'off',
    'prettier/prettier': 'error',
    'arrow-body-style': 'off',
    'prefer-arrow-callback': 'off',
    'vue/no-v-model-argument': 'off',
    'sonarjs/no-duplicate-string': 'off'
  },
  settings: {
    'import/core-modules': ['3d-tiles-renderer/plugins'],
    'import/resolver': {
      typescript: {},
      alias: {
        map: [['@', './src']],
        extensions: ['.ts', '.js', '.jsx', '.json', '.vue']
      }
    }
  },
  globals: {
    getAllEnv: 'readonly',
    getEnv: 'readonly'
  }
};
