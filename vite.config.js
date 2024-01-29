/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
<<<<<<< Updated upstream
 * @LastEditTime: 2024-01-29 18:54:25
 * @LastEditors: cy
=======
 * @LastEditTime: 2024-01-26 17:18:20
 * @LastEditors: cy
>>>>>>> Stashed changes
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\vite.config.js
 */
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default ({ mode }) => {
  return defineConfig({
    plugins: [vue()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'), // 设置 `@` 指向 `src` 目录
        '@img': resolve(__dirname, 'src/assets/images')
      }
    },
    base: loadEnv(mode, process.cwd()).VITE_APP_PUBLIC_PATH, // 设置打包路径
    define: {
      'process.env': {
        BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_API_BASE_URL,
        NODE_ENV: loadEnv(mode, process.cwd()).VITE_NODE_ENV,
        VITE_APP_MINIO_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_MINIO_BASE_URL,
        VITE_APP_MINIO_DEFAULT_PREFIX: loadEnv(mode, process.cwd()).VITE_APP_MINIO_DEFAULT_PREFIX,
        VITE_APP_DOCUMENT: loadEnv(mode, process.cwd()).VITE_APP_DOCUMENT,
        VITE_APP_RESOURCE_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_RESOURCE_BASE_URL,
        VITE_APP_FUNCITY_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_FUNCITY_BASE_URL,
        VITE_APP_FUNCITY_SKYBOX_BASE_URL: loadEnv(mode, process.cwd())
          .VITE_APP_FUNCITY_SKYBOX_BASE_URL,
        VITE_APP_PUBLIC_PATH: loadEnv(mode, process.cwd()).VITE_APP_PUBLIC_PATH
      }
    },
    server: {
      port: 4050, // 设置服务启动端口号
      open: true, // 设置服务启动时是否自动打开浏览器
      cors: true, // 允许跨域
      host: '0.0.0.0',
      // 设置代理，根据我们项目实际情况配置
      proxy: {
        '/bi-system': {
          target: loadEnv(mode, process.cwd()).VITE_APP_API_BASE_URL, // 代理地址 http://xxx.xxx.xxx.xxx:8000
          changeOrigin: true,
          secure: false
          // rewrite: (path) => path.replace('/api/', '/')
        },
        '/test': {
          target: 'http://10.0.3.10/', // 代理地址 http://xxx.xxx.xxx.xxx:8000
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(`/test`, '')
        }
      }
    }
  });
};
