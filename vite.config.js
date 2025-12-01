/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2025-03-21 10:32:15
 * @LastEditors: su su@frontop.cn
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\vite.config.js
 */
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import webWorkerLoader from 'rollup-plugin-web-worker-loader';
import glsl from 'vite-plugin-glsl';
import AutoImport from 'unplugin-auto-import/vite';

// 运行期环境暴露：构建时生成 public/runtime-env.js（只导出 VITE_ 前缀）
import fs from 'node:fs';
import path from 'node:path';

function writeRuntimeEnvFile(env) {
  const expose = env.EXPOSE_RUNTIME_ENV === 'true';
  if (!expose) return;

  // 筛选出以 VITE_ 开头的环境变量，并添加打包时间字段
  const exposed = {
    ...Object.fromEntries(Object.entries(env).filter(([k]) => k.startsWith('VITE_'))),
    // 新增 BUILD_TIME 字段，值为当前 ISO 格式时间（包含时区信息，更精确）
    BUILD_TIME: new Date().toLocaleString()
  };

  const out =
    '// Auto-generated at build time. You can edit this file after deploy.\n' +
    'window.__APP_ENV__ = ' +
    JSON.stringify(exposed, null, 2) +
    ';\n';

  const publicDir = path.resolve(process.cwd(), 'public');
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'runtime-env.js'), out, 'utf-8');
  console.log('[runtime-env] wrote public/runtime-env.js');
}

function clearRuntimeEnvFile() {
  const publicDir = path.resolve(process.cwd(), 'public');
  const file = path.join(publicDir, 'runtime-env.js');

  if (fs.existsSync(file)) {
    fs.writeFileSync(
      file,
      '// Cleared at dev serve time. Runtime env will be injected only at build.\n' +
        'window.__APP_ENV__ = {};\n',
      'utf-8'
    );
    console.log('[runtime-env] cleared public/runtime-env.js for dev serve');
  }
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), ''); // 只加载一次
  // base 路径兜底并标准化为以 / 结尾
  const baseFromEnv = env.VITE_APP_PUBLIC_PATH || '/';
  const base = baseFromEnv.endsWith('/') ? baseFromEnv : baseFromEnv + '/';

  // 仅在 build 时生成 runtime-env.js（dev 不需要）
  if (command === 'build' && env?.EXPOSE_RUNTIME_ENV === 'true') {
    writeRuntimeEnvFile(env);
  } else if (command === 'serve' || (command === 'build' && env?.EXPOSE_RUNTIME_ENV === 'false')) {
    clearRuntimeEnvFile();
  }

  // 代理目标只读一次，避免在 createProxyConfig 里重复 loadEnv
  const API_BASE = env.VITE_APP_API_BASE_URL;

  const proxyKeys = ['/bi-system', '/user', '/order', '/online', '/Agg', '/BI'];
  const proxyConfig = proxyKeys.reduce((acc, key) => {
    acc[key] = {
      target: API_BASE,
      changeOrigin: true,
      secure: false
    };
    return acc;
  }, {});

  return {
    plugins: [
      vue(),
      glsl(),
      AutoImport({
        // 让 getEnv/getAllEnv 可在任意地方直接使用（无需 import）
        // 这里用相对项目根的路径，避免别名解析差异
        imports: [
          {
            'src/env/env': ['getEnv', 'getAllEnv']
          }
        ],
        include: [
          /\.[cm]?[jt]s$/, // .js/.ts/.cjs/.mjs
          /\.vue$/,
          /\.md$/
        ],
        exclude: [/node_modules/, /\.git/, /dist/],
        // 生成全局声明，哪怕是 JS 项目也无碍（利于 IDE/TS 支持）
        // dts: 'src/auto-imports.d.ts',
        dts: process.env.CI ? false : 'src/auto-imports.d.ts',
        // 不用写 imports，直接扫本地目录
        // 会把 src/utils/ 下“所有命名导出”自动注入到任何文件的作用域
        dirs: [
          'src/env' // 这里包含了 src/utils/env.js
        ],
        // 生成 ESLint 配置，避免 “no-undef”
        eslintrc: {
          enabled: !process.env.CI,
          filepath: './.eslintrc-auto-import.json',
          globalsPropValue: true
        }
      })
    ],
    optimizeDeps: {
      // 一般无需显式排除 fsevents（仅 macOS 可选依赖），保留你的原注释
      exclude: ['fsevents']
    },
    build: {
      // terser 压缩（保留你原策略，同时清理重复项）
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          passes: 3
        },
        format: {
          comments: false,
          ascii_only: true
        },
        toplevel: true,
        keep_classnames: /^WebGL2RenderingContext$/ // 与 manualChunks 配合
      },
      rollupOptions: {
        output: {
          manualChunks: {
            fusiongl: ['@maptalks/fusiongl']
          }
        },
        plugins: [webWorkerLoader()]
      },
      emptyOutDir: true
      // sourcemap: false, // 生产环境一般关闭；排查问题可临时打开
      // cssCodeSplit: true, // 默认已开启，如需合并为一个 CSS 可改为 false
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'), // 设置 `@` 指向 `src` 目录
        '@img': resolve(__dirname, 'src/assets/images'),
        '@v3': resolve(__dirname, 'src/v3')
      }
    },
    // 统一使用标准 base
    base,
    assetsInclude: ['**/*.bin', '**/*.hdr', '**/*.stbn'],
    // 保留原有的 define 配置 适配BI环境
    define: {
      'process.env': {
        BASE_URL: loadEnv(mode, process.cwd()).VITE_APP_API_BASE_URL,
        NODE_ENV: loadEnv(mode, process.cwd()).VITE_NODE_ENV,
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
      port: 4050,
      open: true,
      cors: true,
      host: '0.0.0.0',
      proxy: {
        ...proxyConfig
        // '/f': {
        //   target: 'http://10.7.11.123:8000/',
        //   changeOrigin: true,
        //   secure: false,
        //   rewrite: (p) => p.replace(/^\/f/, '')
        // }
      }
    }
  };
});
