/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-03-07 14:58:21
 * @LastEditors: cy
 * @LastEditTime: 2024-03-26 18:13:04
 */
class ExportUtil {
  static exportConfig(config) {
    const layers = [];
    config.layers.forEach((lyr) => {
      if (lyr.name === '底图') {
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
          rightSideOptions: bb.rightSideOptions
        });
      } else if (bb.name === '底图') {
        resultModule.push({
          type: 'baseMap',
          rightSideOptions: bb.rightSideOptions
        });
      } else {
        resultModule.push({
          type: bb.fileType,
          rightSideOptions: bb.rightSideOptions
        });
      }
    });
    resultModule.push({ type: 'lights', config: config.environment.lights });
    resultModule.push({ type: 'postProcess', config: config.config.specialEffects });
    console.log(resultModule);
  }
}
export default ExportUtil;
