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
// eslint-disable-next-line import/no-extraneous-dependencies
import resolve from '@rollup/plugin-node-resolve';
// eslint-disable-next-line import/no-extraneous-dependencies
import webWorkerLoader from 'rollup-plugin-web-worker-loader';
import RollupFtPlugin from './rollup-ft-plugin.mjs';
// import builtins from 'rollup-plugin-node-builtins';
// import globals from 'rollup-plugin-node-globals';

const extensions = ['.js'];

export default {
  input: './src/funcity/index.js',
  plugins: [
    resolve(),

    commonjs({
      runtimeHelpers: false,
      include: [
        'src/funcity/lib/*',
        'node_modules/@maptalks/regl/dist/regl.min.js',
        'node_modules/heatmap.js/build/heatmap.js'
      ],
      exclude: ['@maptalks/fusiongl'],
      externalHelpers: true,
      transformMixedEsModules: false,
      extensions
    }),

    json(),
    babel({
      runtimeHelpers: true,
      exclude: 'node_modules/**',
      externalHelpers: true,
      // presets: [
      //   [
      //     '@babel/preset-env',
      //     {
      //       targets: '> 0.25%, not dead'
      //     }
      //   ]
      // ],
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
    format: 'es',
    name: 'ftcity',
    file: 'public/vendor/ftcity.js',
    plugins: [
      terser({
        compress: {
          drop_console: true,
          keep_classnames: /^WebGL2RenderingContext$/
        },
        mangle: {
          keep_classnames: /^WebGL2RenderingContext$/
        }
      })
    ]
  },
  // external: [/^((?!maptalks).)*$/, /^((?!three).)*$/, /^((?!heatmap).)*$/, /^((?!poly-extrude).)*$/]
  external: [
    /^(?=.*node_modules)(?!.*maptalks)(?!.*\/three)(?!.*heatmap)(?!.*poly-extrude).*$/
    // /^(?=.*node_modules)(?!.*three).*$/,
    // /^(?=.*node_modules)(?!.*heatmap).*$/,
    // /^(?=.*node_modules)(?!.*poly-extrude).*$/
  ]
};
