/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2024-04-28 18:22:57
 * @LastEditors: aoyaZY
[0x7FFBAEAF7E90] ANOMALY: meaningless REX prefix used 3284002331@qq.com
[0x7FFBAEAF7E90] ANOMALY: meaningless REX prefix used
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\vite.config.js
 */
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import webWorkerLoader from 'rollup-plugin-web-worker-loader';

// https://vitejs.dev/config/
export default ({ mode }) => {
  const config = ['/bi-system', '/bi-system-new', '/user', '/order', '/online', '/Agg', '/BI'];
  function createProxyConfig(config) {
    const result = {};
    config.forEach((key) => {
      result[key] = {
        target: loadEnv(mode, process.cwd()).VITE_APP_API_BASE_URL,
        changeOrigin: true,
        secure: false
      };
    });
    return result;
  }

  const proxyConfig = createProxyConfig(config);
  // 打包配置
  return defineConfig({
    plugins: [vue()],
    build: {
      // minify为false时，不对代码格式压缩，minify为'terser'时，会对格式压缩，并改写类名
      // minify: false,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          keep_fnames: false,
          passes: 3
        },
        format: {
          comments: false,
          ascii_only: true
        },
        toplevel: true,
        keep_fnames: false,
        keep_classnames: /^WebGL2RenderingContext$/ // 保持类名，要和下面的manualChunks配合使用
      },

      rollupOptions: {
        output: {
          // 将某几个包单独打成一个文件
          manualChunks: {
            fusiongl: ['@maptalks/fusiongl']
          }
        },
        plugins: [
          webWorkerLoader()
          // globals(),
          // builtins()
        ]
      },
      emptyoutDir: true
    },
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
        VITE_APP_BASE_API: loadEnv(mode, process.cwd()).VITE_APP_BASE_API,
        VITE_APP_API_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_API_BASE_URL,
        VITE_APP_ENV: loadEnv(mode, process.cwd()).VITE_APP_ENV,
        VITE_APP_MINIO_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_MINIO_BASE_URL,
        VITE_APP_MINIO_DEFAULT_PREFIX: loadEnv(mode, process.cwd()).VITE_APP_MINIO_DEFAULT_PREFIX,
        VITE_APP_DOCUMENT: loadEnv(mode, process.cwd()).VITE_APP_DOCUMENT,
        VITE_APP_RESOURCE_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_RESOURCE_BASE_URL,
        VITE_APP_FUNCITY_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_FUNCITY_BASE_URL,
        VITE_APP_BI_BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_BI_BASE_URL,
        VITE_APP_PUBLIC_PATH: loadEnv(mode, process.cwd()).VITE_APP_PUBLIC_PATH,
        VITE_APP_WEBSITE_PAY: loadEnv(mode, process.cwd()).VITE_APP_WEBSITE_PAY
      }
    },
    server: {
      port: 4050, // 设置服务启动端口号
      open: true, // 设置服务启动时是否自动打开浏览器
      cors: true, // 允许跨域
      host: '0.0.0.0',
      // 设置代理，根据我们项目实际情况配置
      proxy: {
        ...proxyConfig
        // '/test': {
        //   target: 'http://10.0.3.10/', // 代理地址 http://xxx.xxx.xxx.xxx:8000
        //   changeOrigin: true,
        //   secure: false,
        //   rewrite: (path) => path.replace(`/test`, '')
        // },
        // '/frontop': {
        //   target: 'http://localhost:8868/', // 代理地址 http://xxx.xxx.xxx.xxx:8000
        //   changeOrigin: true,
        //   secure: false
        // }
      }
    }
  });
};
