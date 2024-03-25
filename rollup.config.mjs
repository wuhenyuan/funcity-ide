/* eslint-disable sonarjs/no-duplicate-string */
/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-09-08 17:47:56
 * @LastEditors: cy
 * @LastEditTime: 2024-03-25 14:46:47
 */
import babel from 'rollup-plugin-babel';
// // import { uglify } from 'rollup-plugin-uglify';
import commonjs from '@rollup/plugin-commonjs';
import images from '@rollup/plugin-image';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';
// eslint-disable-next-line import/no-extraneous-dependencies
import resolve from '@rollup/plugin-node-resolve';
// import builtins from 'rollup-plugin-node-builtins';
// import globals from 'rollup-plugin-node-globals';

const extensions = ['.js'];

export default {
  input: './src/funcity/index.js',
  plugins: [
    resolve(),
    commonjs({
      runtimeHelpers: false,
      include: ['node_modules', 'node_modules/**', 'node_modules/**/*', 'src/funcity/lib/*'],
      exclude: ['@maptalks/fusiongl'],
      externalHelpers: true,
      transformMixedEsModules: true,
      extensions
    }),
    // globals(),
    // builtins(),
    json(),
    babel({
      runtimeHelpers: true,
      exclude: 'node_modules/**',
      externalHelpers: true,
      plugins: [['@babel/plugin-transform-runtime']],
      extensions
    }),
    images({ include: ['**/*.png', '**/*.jpg'] }),
    // uglify(),
    terser({
      compress: {
        keep_classnames: true,
        keep_fnames: true
      },
      mangle: {
        keep_classnames: true,
        keep_fnames: true
      },
      keep_classnames: true,
      keep_fnames: true
    })
  ],
  output: {
    format: 'umd',
    name: 'funcityTools',
    file: 'public/vendor/funcityTools.js',
    plugins: [
      terser({
        compress: {
          keep_classnames: true,
          keep_fnames: true
        },
        mangle: {
          keep_classnames: true,
          keep_fnames: true
        },
        keep_classnames: true,
        keep_fnames: true
      })
    ]
    // manualChunks: {
    //   fusiongl: ['@maptalks/fusiongl']
    // }
  }
};
