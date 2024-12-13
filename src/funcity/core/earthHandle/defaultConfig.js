import skycloud from '../../../assets/texture/skycloud.png';

export default {
  type: 'pic', // pic:图片, tile:瓦片,vec:矢量
  atmosphere: 'outside', // outside: 外部大气层, inside: 内部大气层,both: 外部和内部大气层, none: 没有大气层
  landcolor: '#0888B8',
  seacolor: '#00073B',
  sourceUrl: '',
  canvasFilter:
    'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
  texturl:
    'https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
  showText: true,
  effects: [
    {
      type: 'pointArea',
      config: {
        size: 10,
        interval: 10,
        color: '#ffffff',
        opacity: 0.5,
        height: 0
      }
    },
    {
      type: 'lineArea',
      config: {
        size: 10,
        interval: 10,
        color: '#ffffff',
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971009/bd501e77-dd8f-4ae3-8905-85ded22c3e61.geojson',
        opacity: 0.5,
        height: 0
      }
    },
    {
      type: 'cloud',
      config: {
        radius: 150500,
        cloudUrl: skycloud,
        speed: 1,
        opacity: 0.85
      }
    }
  ]
};
