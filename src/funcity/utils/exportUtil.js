/* eslint-disable no-param-reassign */
/*
 * @Description:
 * @Autor: cy
 * @Date: 2024-03-07 14:58:21
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2024-04-03 09:38:55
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
          // if (l.dataType === 'polygon') {
          //   l.rightSideOptions.buildingStyle.windowFill.enable = false;
          //   l.rightSideOptions.buildingStyle.AOMap = {
          //     enable: false, // 是否启用
          //     AOMapUrl: '', // 贴图地址
          //     intensity: 1 // A0强度
          //   };
          //   const filterarr = l.rightSideOptions.buildingStyle.fill[1].uvFilter.filterArr;
          //   const obj = Object.keys(filterarr);
          //   obj.forEach((element) => {
          //     filterarr[element].alphaUrl = '';
          //   });

          //   l.rightSideOptions.planStyle.windowFill.enable = false;
          //   l.rightSideOptions.planStyle.AOMap = {
          //     enable: false, // 是否启用
          //     AOMapUrl: '', // 贴图地址
          //     intensity: 1 // A0强度
          //   };
          // }
          layers.push(l);

          console.log(l);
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
    resultModule.push({ type: 'skyBox', config: config.config.skyBox });
    console.log(resultModule);
  }
}
export default ExportUtil;
