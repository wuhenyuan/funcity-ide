/* eslint-disable sonarjs/no-duplicate-string */
/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-09-08 17:47:56
 * @LastEditors: cy
 * @LastEditTime: 2024-04-11 18:52:59
 */
import babel from 'rollup-plugin-babel';
// // import { uglify } from 'rollup-plugin-uglify';
import commonjs from '@rollup/plugin-commonjs';
import images from '@rollup/plugin-image';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';
import alias from '@rollup/plugin-alias';
// eslint-disable-next-line import/no-extraneous-dependencies
import resolve from '@rollup/plugin-node-resolve';
// eslint-disable-next-line import/no-extraneous-dependencies
import webWorkerLoader from 'rollup-plugin-web-worker-loader';
import RollupFtPlugin from './rollup-ft-plugin.mjs';
// import builtins from 'rollup-plugin-node-builtins';
// import globals from 'rollup-plugin-node-globals';
import fix3DTilesPlugins from './build/fix-3d-tiles-plugins.js';

const extensions = ['.js'];

export default {
  input: './src/funcity/index.js',
  plugins: [
    fix3DTilesPlugins(),

    resolve({ extensions: ['.js', '.mjs', '.ts', '.json'] }),

    commonjs({
      runtimeHelpers: false,
      include: ['node_modules', 'node_modules/**', 'node_modules/**/*', 'src/funcity/lib/*'],
      exclude: ['@maptalks/fusiongl'],
      externalHelpers: true,
      transformMixedEsModules: true,
      extensions
    }),

    json(),
    babel({
      runtimeHelpers: true,
      exclude: 'node_modules/**',
      externalHelpers: true,
      plugins: [
        '@babel/plugin-transform-runtime',
        '@babel/plugin-proposal-optional-chaining',
        '@babel/plugin-proposal-nullish-coalescing-operator'
      ],
      extensions
    }),
    images({ include: ['**/*.png', '**/*.jpg'] }),
    webWorkerLoader({
      'web-worker': /.worker(.+)/
    }),
    RollupFtPlugin()
    // globals(),
    // builtins()
  ],
  output: {
    format: 'umd',
    name: 'ftcity',
    file: 'public/funcity-ide/src/ftcity.js',
    plugins: [
      terser({
        toplevel: true,
        keep_fnames: false,
        compress: {
          drop_console: true,
          keep_fnames: false,
          keep_classnames: /^WebGL2RenderingContext$/
        },
        format: {
          comments: false,
          ascii_only: true
        },
        mangle: {
          keep_classnames: /^WebGL2RenderingContext$/
        }
      })
    ]
  }
};
