/* eslint-disable import/no-extraneous-dependencies */
import vue from '@vitejs/plugin-vue';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import replace from '@rollup/plugin-replace';
import { terser } from 'rollup-plugin-terser';

// scss打包
import scss from 'rollup-plugin-scss';
// 图片转base64
import url from '@rollup/plugin-url';

export default {
  input: 'src/components/ft-element/common.js',
  output: {
    file: 'public/components/components.umd.js',
    format: 'umd',
    name: 'components',
    globals: {
      vue: 'Vue',
      loading: 'loading',
      loadingVideo: 'loadingVideo',
      progressBottom: 'progressBottom',
      progressBg: 'progressBg'
    }
  },
  plugins: [
    // scss打包 并压缩
    scss({ fileName: 'style.css', outputStyle: 'compressed' }),
    url({
      limit: Infinity, // 不限制文件大小 全部转成base64
      include: [
        '**/*.png',
        '**/*.jpg',
        '**/*.gif',
        '**/*.svg',
        '**/*.jpeg',
        '**/*.webp',
        '**/*.ico',
        '**/*.webm',
        '**/*.mp4',
        '**/*.mp3'
      ], // 需要转换的文件类型
      exclude: ['node_modules/**'], // 排除哪些文件
      // fileName: '[dirname][hash][extname].[name].[ext]', // 转换后的文件名格式
      emitFiles: false,
      destDir: 'public/components-test/assets/'
      // publicPath: '/assets/' // 转换后的文件路径
    }),
    vue(),
    resolve(),
    commonjs(),
    terser(),
    replace({
      preventAssignment: true,
      'process.env.NODE_ENV': JSON.stringify('production'),
      __buildDate__: () => JSON.stringify(new Date()),
      __buildVersion: 1
    })
    // {
    //   name: 'filter-folder',
    //   resolveId(id) {
    //     // 只允许特定文件夹内的文件
    //     if (id.startsWith('src/components/ft-element')) {
    //       return true; // 允许打包
    //     }
    //     return false; // 拒绝打包
    //   }
    // }
  ]
};
