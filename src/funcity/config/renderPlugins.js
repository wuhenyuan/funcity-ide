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

export default { line, polygon };
