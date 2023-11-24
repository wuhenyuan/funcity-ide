import { LineGeojsonRightOptions, PointGeojsonRightOptions } from '../config/default';

const { maptalks } = window;
export default class DataGenerator {
  static generateGeojson(data) {
    const feature = JSON.parse(data).features[0];
    const dataType = DataGenerator.getGeojsonType(feature);
    const formSet = {
      type: 'geojson',
      name: '线数据',
      visible: true,
      dataType
    };
    formSet.rightSideOptions = DataGenerator.genGeojsonOptionsByDataType(dataType);
    return formSet;
  }

  static genGeojsonOptionsByDataType(dataType) {
    if (dataType === 'line') return LineGeojsonRightOptions;
    if (dataType === 'point') return PointGeojsonRightOptions;
    if (dataType === 'polygon') return [];
    return [];
  }

  static getGeojsonType(feature) {
    if (maptalks.GeoJSONUtil.isGeoJSONPoint(feature)) return 'point';
    if (maptalks.GeoJSONUtil.isGeoJSONLine(feature)) return 'line';
    if (maptalks.GeoJSONUtil.isGeoJSONPolygon(feature)) return 'polygon';
    return '';
  }
}
