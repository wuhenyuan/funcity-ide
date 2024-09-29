/* eslint-disable import/no-extraneous-dependencies */
import vue from 'rollup-plugin-vue';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import replace from '@rollup/plugin-replace';
import { terser } from 'rollup-plugin-terser';
import scss from 'rollup-plugin-scss';

export default {
  input: 'src/views/view/view.vue',
  output: {
    file: 'public/lib/index.umd.js',
    format: 'umd',
    name: 'frontopCloud',
    globals: {
      vue: 'Vue',
      window: 'window',
      frontopCloud: 'frontopCloud'
    }
  },
  plugins: [
    scss({ fileName: 'style.css', outputStyle: 'compressed' }),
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
  ]
};
