/* eslint-disable sonarjs/no-duplicate-string */
const polygon = {
  fill: {
    type: 'fill',
    dataConfig: {
      type: 'fill',
      only2D: true
    },
    sceneConfig: {
      blendSrc: 'src alpha',
      blendDst: 'one minus src alpha',
      depthRange: [0, 1],
      excludes: [],
      depthFunc: '<=',
      antialias: false
    }
  },
  lit: {
    type: 'lit',
    dataConfig: {
      type: '3d-extrusion',
      altitudeProperty: null,
      minHeightProperty: null,
      altitudeScale: 1,
      defaultAltitude: 10,
      topThickness: 0,
      top: true,
      side: true
    },
    sceneConfig: {
      blendSrc: 'src alpha',
      blendDst: 'one minus src alpha',
      depthRange: [0, 1],
      excludes: [],
      depthFunc: '<=',
      animation: null,
      animationDuration: 800
    }
  },
  water: {
    type: 'water',
    dataConfig: {
      type: 'fill'
    }
  },
  wirefram: {
    type: 'wireframe',
    dataConfig: {
      type: '3d-wireframe',
      altitudeProperty: 'height',
      minHeightProperty: 'min_height',
      altitudeScale: 1,
      defaultAltitude: 10,
      topThickness: 0,
      top: true,
      side: true
    }
  },
  phong: {
    type: 'phong',
    dataConfig: {
      type: '3d-extrusion',
      altitudeProperty: 'height',
      minHeightProperty: 'min_height',
      altitudeScale: 1,
      defaultAltitude: 10,
      topThickness: 0,
      top: true,
      side: true
    },
    sceneConfig: {
      blendSrc: 'src alpha',
      blendDst: 'one minus src alpha',
      depthRange: [0, 1],
      excludes: [],
      depthFunc: '<=',
      animation: null,
      animationDuration: 800
    }
  }
};

const line = {
  line: {
    type: 'line',
    dataConfig: {
      type: 'line',
      only2D: true
    },
    sceneConfig: {
      blendSrc: 'src alpha',
      blendDst: 'one minus src alpha',
      depthRange: [0, 1],
      excludes: [],
      depthFunc: '<=',
      trailAnimation: {
        enable: false,
        speed: 1,
        trailLength: 500,
        trailCircle: 1000
      }
    }
  },
  lineGradient: {
    type: 'line-gradient',
    dataConfig: {
      type: 'line',
      only2D: true
    },
    sceneConfig: {
      blendSrc: 'src alpha',
      blendDst: 'one minus src alpha',
      depthRange: [0, 1],
      excludes: [],
      depthFunc: '<=',
      trailAnimation: {
        enable: false,
        speed: 1,
        trailLength: 500,
        trailCircle: 1000
      }
    }
  },
  // fill: {
  //   type: 'fill',
  //   dataConfig: {
  //     type: 'fill',
  //     only2D: true
  //   },
  //   sceneConfig: {
  //     blendSrc: 'src alpha',
  //     blendDst: 'one minus src alpha',
  //     depthRange: [0, 1],
  //     excludes: [],
  //     depthFunc: '<=',
  //     antialias: false
  //   }
  // },
  nativeLine: {
    type: 'native-point',
    dataConfig: {
      type: 'native-line',
      only2D: true
    },
    sceneConfig: {
      blendSrc: 'src alpha',
      blendDst: 'one minus src alpha',
      depthRange: [0, 1],
      excludes: [],
      depthFunc: '<='
    }
  }
};

const polygonStyle = {
  fillPolygon: {
    filter: ['all', ['==', '$layer', 'building'], ['==', '$type', 'Polygon']],
    renderPlugin: {
      dataConfig: {
        type: 'fill'
      },
      sceneConfig: {},
      type: 'fill'
    },
    symbol: {
      polygonBloom: false,
      polygonFill: '#ecc4ac',
      polygonOpacity: 1,
      polygonPatternFile: null
    }
  },
  topPolygon: {
    filter: ['all', ['==', '$layer', 'building'], ['==', '$type', 'Polygon']],
    renderPlugin: {
      type: 'lit',
      dataConfig: {
        type: '3d-extrusion',
        altitudeProperty: 'height',
        minHeightProperty: 'min_height',
        altitudeScale: 1,
        defaultAltitude: 10,
        topThickness: 2,
        top: true,
        side: false
      },
      sceneConfig: {
        animation: null,
        animationDuration: 800
      }
    },
    symbol: {
      polygonOpacity: 0.6,
      material: {
        baseColorTexture: '',
        baseColorFactor: [0.3137254901960784, 0.30980392156862746, 0.3137254901960784, 1],
        hsv: [-0.022, -0.511, -0.362],
        baseColorIntensity: 0.84,
        contrast: 3.564,
        outputSRGB: 1,
        roughnessFactor: 0.11,
        metallicFactor: 0.67,
        uvScale: [1, 1],
        uvOffset: [0, 0],
        uvRotation: 0,
        emissiveTexture: '',
        emissiveFactor: [0, 0, 0],
        emitColorFactor: 0.27,
        emitMultiplicative: 0,
        albedoPBRFactor: 1,
        outputLinear: 0,
        clearCoatF0: 0.04,
        emitColor: [0, 0, 0]
      }
    }
  },
  sidePolygon: {
    filter: ['all', ['==', '$layer', 'building'], ['==', '$type', 'Polygon']],
    renderPlugin: {
      type: 'lit',
      dataConfig: {
        type: '3d-extrusion',
        altitudeProperty: 'height',
        minHeightProperty: 'min_height',
        altitudeScale: 1,
        defaultAltitude: 10,
        topThickness: 2,
        top: false,
        side: true,
        sideVerticalUVMode: 1
      }
    },
    symbol: {
      bloom: false,
      ssr: false,
      polygonOpacity: 1,
      material: {
        baseColorTexture: '',
        baseColorFactor: [1, 1, 1, 1],
        hsv: [0, 0.446, -0.158],
        baseColorIntensity: 1.318,
        contrast: 1.414,
        outputSRGB: 1,
        metallicRoughnessTexture: '',
        roughnessFactor: 0.7,
        metallicFactor: 1,
        normalTexture: '',
        uvScale: [5, 5],
        uvOffset: [0, 0],
        normalMapFactor: 0.69,
        normalMapFlipY: 0,
        bumpTexture: '',
        occlusionTexture: ''
      }
    }
  },
  water: {
    filter: true,
    renderPlugin: {
      dataConfig: {
        type: 'fill'
      },
      sceneConfig: {},
      type: 'water'
    },
    symbol: {
      ssr: true,
      texWaveNormal: '',
      texWavePerturbation: '',
      waterBaseColor: [0.611764705882353, 0.7529411764705882, 0.9764705882352941, 1],
      contrast: 1.425,
      hsv: [0, -0.596, 0],
      uvScale: 3,
      animation: true,
      waterSpeed: 1,
      waterDirection: 0
    }
  }
};

export default { line, polygon, polygonStyle };
