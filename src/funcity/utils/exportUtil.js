/* eslint-disable no-param-reassign */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-03-07 14:58:21
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-05-16 15:48:02
 */
class ExportUtil {
  static exportConfig(config) {
    const layers = [];
    config.layers.forEach((lyr) => {
      if (lyr.name === '底图' || lyr.name === 'fun地球') {
        lyr.layers.forEach((l) => {
          layers.push(l);
        });
      } else if (lyr.name === 'fun城市') {
        if (!lyr.layers[0]) return;
        lyr.layers[0].layers.forEach((l) => {
          layers.push(l);
        });
      }
    });
    const resultModule = [];
    layers.forEach((element) => {
      const bb = typeof element === 'string' ? JSON.parse(element) : element;
      if (bb.name === '底图标注') {
        resultModule.push({
          type: 'baseMapFont',
          rightSideOptions: JSON.parse(bb.rightSideOptions)
        });
      } else if (bb.name === '底图') {
        resultModule.push({
          type: 'baseMap',
          rightSideOptions: JSON.parse(bb.rightSideOptions)
        });
      } else {
        resultModule.push({
          type: bb.type,
          rightSideOptions: JSON.parse(bb.rightSideOptions)
        });
      }
    });
    resultModule.push({
      type: 'sceneEnv',
      config: {
        lights: config.environment.lights,
        skyBox: config.config.maptalksMap.options.skyBox,
        ambient: {
          HDR: config.config.maptalksMap.options.ambient.HDR
        }
      }
    });
    resultModule.push({
      type: 'globalEnv',
      config: {
        specialEffects: config.config.maptalksMap.options.specialEffects
      }
    });
    // resultModule.push({ type: 'lights', config: config.environment.lights });
    // resultModule.push({ type: 'postProcess', config: config.config.specialEffects });
    // resultModule.push({ type: 'skyBox', config: config.config.skyBox });
    console.log(resultModule);
  }
}
export default ExportUtil;
