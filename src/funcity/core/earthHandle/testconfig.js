import skycloud from '../../../assets/texture/skycloud.png';

const config1 = {
  type: 'vec', // pic:图片, tile:瓦片,vec:矢量
  atmosphere: 'outside', // outside: 外部大气层, inside: 内部大气层,both: 外部和内部大气层, none: 没有大气层
  landcolor: '#0067fB',
  isaddNormal: true,
  seacolor: '#034CBC',
  sourceUrl:
    'http://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
  canvasFilter:
    'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
  texturl:
    'https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
  showText: true,
  effects: [
    {
      type: 'pointArea',
      config: {
        size: 2,
        interval: 10,
        color: '#ffdd99',
        opacity: 1,
        height: 10000
      }
    },
    {
      type: 'pointArea',
      config: {
        size: 4,
        interval: 20,
        color: '#22ffff',
        opacity: 1,
        height: 30000
      }
    },
    {
      type: 'lineArea',
      config: {
        lineWidth: 2,
        interval: 10,
        color: '#00ddff',
        speed: 0.4,
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971045/8e709786-818a-4dd1-b88d-0c597ab7de76.geojson',
        opacity: 1,
        fill: 'http://10.0.3.243:60034/version-test/cityScene/1407967924/4a239da5-aac7-4412-982b-ffcaa010cbed.png',
        height: 200
      }
    },
    {
      type: 'lineArea',
      config: {
        lineWidth: 4,
        interval: 10,
        color: '#ffffff',
        speed: 0.4,
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971045/8e709786-818a-4dd1-b88d-0c597ab7de76.geojson',
        opacity: 0.2,
        height: 20000
      }
    },
    {
      type: 'lineArea',
      config: {
        lineWidth: 3,
        interval: 10,
        color: '#00ffff',
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971009/bd501e77-dd8f-4ae3-8905-85ded22c3e61.geojson',
        opacity: 1,
        speed: 0.4,
        fill: 'http://10.0.3.243:60034/version-test/cityScene/1407967924/4a239da5-aac7-4412-982b-ffcaa010cbed.png',
        height: 250
      }
    }
    // {
    //   type: 'cloud',
    //   config: {
    //     radius: 150500,
    //     cloudUrl: skycloud,
    //     speed: 1,
    //     opacity: 0.85
    //   }
    // }
    // {
    //   type: 'cloud',
    //   config: {
    //     radius: 170500,
    //     cloudUrl: skycloud,
    //     speed: 1,
    //     opacity: 0.85
    //   }
    // }
  ]
};

const config2 = {
  type: 'tile', // pic:图片, tile:瓦片,vec:矢量
  isaddNormal: true,
  atmosphere: 'outside', // outside: 外部大气层, inside: 内部大气层,both: 外部和内部大气层, none: 没有大气层
  landcolor: '#00073B',
  seacolor: '#062CBC',
  sourceUrl:
    'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
  canvasFilter:
    'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
  texturl:
    'https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
  showText: true,
  effects: [
    {
      type: 'lineArea',
      config: {
        lineWidth: 2,
        interval: 10,
        color: '#ffffff',
        speed: 0.4,
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971045/8e709786-818a-4dd1-b88d-0c597ab7de76.geojson',
        opacity: 1,
        height: 200
      }
    },
    {
      type: 'lineArea',
      config: {
        lineWidth: 4,
        interval: 10,
        color: '#ffffff',
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971009/bd501e77-dd8f-4ae3-8905-85ded22c3e61.geojson',
        opacity: 1,
        height: 250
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
    // {
    //   type: 'cloud',
    //   config: {
    //     radius: 170500,
    //     cloudUrl: skycloud,
    //     speed: 1,
    //     opacity: 0.85
    //   }
    // }
  ]
};

const config3 = {
  type: 'pic', // pic:图片, tile:瓦片,vec:矢量
  atmosphere: 'outside', // outside: 外部大气层, inside: 内部大气层,both: 外部和内部大气层, none: 没有大气层
  landcolor: '#00073B',
  seacolor: '#062CBC',
  sourceUrl:
    'http://10.0.3.243:60034/version-test/cityScene/1407971045/3c6d2d9f-770d-4b34-819e-fb22352d27bc.jpg',
  canvasFilter:
    'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
  texturl:
    'https://t0.tianditu.gov.cn/cia_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cia&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
  showText: true,
  effects: [
    {
      type: 'pointArea',
      config: {
        size: 2,
        interval: 10,
        color: '#ffdd99',
        opacity: 1,
        height: 1000
      }
    },
    // {
    //   type: 'pointArea',
    //   config: {
    //     size: 5,
    //     interval: 20,
    //     color: '#22ffff',
    //     opacity: 1,
    //     height: 30000
    //   }
    // },
    {
      type: 'lineArea',
      config: {
        lineWidth: 4,
        interval: 10,
        color: '#0fffff',
        speed: 0.4,
        url: 'http://10.0.3.243:60034/version-test/cityScene/1407971045/8e709786-818a-4dd1-b88d-0c597ab7de76.geojson',
        opacity: 1,
        fill: 'http://10.0.3.243:60034/version-test/cityScene/1407967924/4a239da5-aac7-4412-982b-ffcaa010cbed.png',
        height: 200
      }
    },
    // {
    //   type: 'lineArea',
    //   config: {
    //     lineWidth: 4,
    //     interval: 10,
    //     color: '#ffffff',
    //     speed: 0.4,
    //     url: 'http://10.0.3.243:60034/version-test/cityScene/1407971045/8e709786-818a-4dd1-b88d-0c597ab7de76.geojson',
    //     opacity: 0.2,
    //     height: 20000
    //   }
    // },
    // {
    //   type: 'lineArea',
    //   config: {
    //     lineWidth: 5,
    //     interval: 10,
    //     color: '#00ffff',
    //     url: 'http://10.0.3.243:60034/version-test/cityScene/1407971009/bd501e77-dd8f-4ae3-8905-85ded22c3e61.geojson',
    //     opacity: 1,
    //     fill: 'http://10.0.3.243:60034/version-test/cityScene/1407967924/4a239da5-aac7-4412-982b-ffcaa010cbed.png',
    //     height: 250
    //   }
    // }
    {
      type: 'cloud',
      config: {
        radius: 180500,
        cloudUrl: skycloud,
        speed: 1,
        opacity: 0.3
      }
    }
    // {
    //   type: 'cloud',
    //   config: {
    //     radius: 170500,
    //     cloudUrl: skycloud,
    //     speed: 1,
    //     opacity: 0.85
    //   }
    // }
  ]
};
export { config1, config2, config3 };
