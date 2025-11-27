/* eslint-disable sonarjs/no-duplicate-string */
// 默认底图配置
import skycloud from '../assets/texture/skycloud1k.png';

export const baseConfig = [
  {
    type: 'TileLayer',
    name: '底图',
    enable: false,
    layerType: 'wmts',
    rightSideOptions: {
      layerName: 'mars:hfgh',
      layerFormat: 'png',
      subdomains: ['a', 'b', 'c', 'd'],
      isBaseLayer: false,
      crs: 'EPSG:3857',
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
      maskOptions: {
        sepia: 0,
        brightness: 100,
        invert: 0,
        saturate: 100,
        enable: false,
        'hue-rotate': 0,
        contrast: 100
      },
      url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      token: ''
    }
  },
  {
    layerType: 'wmts',
    rightSideOptions: {
      layerFormat: 'png',
      subdomains: ['a', 'b', 'c', 'd'],
      isBaseLayer: false,
      crs: 'EPSG:3857',
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
      layerName: 'mars:hfgh',
      maskOptions: {
        sepia: 0,
        brightness: 100,
        invert: 0,
        saturate: 100,
        enable: false,
        'hue-rotate': 0,
        contrast: 100
      },
      url: 'http://t0.tianditu.gov.cn/cva_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cva&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      token: ''
    },
    enable: false,
    name: '底图标注',
    type: 'TileLayer'
  }
];

export const v3BaseConfig = [
  {
    subType: 'wmts',
    type: 'TileLayer',
    name: '底图',
    enable: true,
    layerType: 'tilelayer',
    rightSideOptions: {
      layerName: 'mars:hfgh',
      layerFormat: 'png',
      subdomains: ['a', 'b', 'c', 'd'],
      isBaseLayer: false,
      crs: 'EPSG:3857',
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
      maskOptions: {
        sepia: 0,
        brightness: 100,
        invert: 0,
        saturate: 100,
        enable: false,
        'hue-rotate': 0,
        contrast: 100
      },
      url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      token: ''
    }
  },
  {
    subType: 'wmts',
    enable: false,
    name: '底图标注',
    type: 'TileLayer',
    layerType: 'tilelayer',
    rightSideOptions: {
      layerFormat: 'png',
      subdomains: ['a', 'b', 'c', 'd'],
      isBaseLayer: false,
      crs: 'EPSG:3857',
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
      layerName: 'mars:hfgh',
      maskOptions: {
        sepia: 0,
        brightness: 100,
        invert: 0,
        saturate: 100,
        enable: false,
        'hue-rotate': 0,
        contrast: 100
      },
      url: 'http://t0.tianditu.gov.cn/cva_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cva&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      token: ''
    }
  },
  {
    layerType: 'earthLayer',
    subType: 'plane',
    name: '真实地球',
    enable: true,
    rightSideOptions: {
      canvasFilter:
        'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
      url: 'http://10.0.3.243:60034/version-test/48422569-0d08-4824-a263-7a6affb8b9b8.jpg',
      dataType: 'pic',
      showText: true,
      isaddNormal: true,
      texturl:
        'https://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729'
    }
  },
  {
    layerType: 'earthLayer',
    subType: 'cloud',
    name: '云层',
    enable: true,
    rightSideOptions: {
      url: '/src/assets/texture/skycloud1k.png',
      height: 161966,
      opacity: 0.3,
      speed: 1,
      direction: 0
    }
  }
];

export const cityData = [
  {
    environment: {
      lightsShow: false,
      ambient: {
        HDR: 'version-test/cityScene/1407972111/7f696985-8f7c-4361-847a-c8ab459a51d7.hdr'
      },
      skyBox: {
        enable: true,
        isOpen: true,
        skyboxData: {
          img: [
            'version-test/cityScene/1407968381/right_81e70256-20b9-4d44-bdc0-623db58d1ffe.jpg',
            'version-test/cityScene/1407968381/left_5d7a5679-f3db-407d-b612-79632ef244d2.jpg',
            'version-test/cityScene/1407968381/bottom_baf183f5-bdad-47e1-ae65-4b2c86523b7a.jpg',
            'version-test/cityScene/1407968381/top_884e9986-6914-41de-a18f-4324202fa486.jpg',
            'version-test/cityScene/1407968381/front_a9e4eac7-ac15-4827-9572-20e319e6ca82.jpg',
            'version-test/cityScene/1407968381/back_278870ee-dc2c-494c-837c-b4c595556a6e.jpg'
          ],
          name: 'skyImgFolder.zip'
        },
        backgroundUrl: 'version-test/36729564-0662-47e1-8666-6550b7f9c0a3.jpg',
        backgroundType: '天空盒',
        backgroundColor: 'rgb(36, 49, 94)'
      },
      lights: [
        {
          bias: 0.0001,
          show: true,
          type: 'directionalLight',
          angle: 60,
          color: 'rgb(255, 255, 255)',
          focus: 1,
          index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
          radius: 100,
          target: [0, 0, 0],
          mapSize: '2048,2048',
          rotateX: -69.2,
          rotateY: 101.5,
          distance: 5000,
          isHelper: false,
          position: [1000, 1000, 1000],
          skyColor: 'rgba(255,255,255,1)',
          tabsName: '平行光',
          intensity: 2,
          shadowArea: 25000,
          groundColor: 'rgba(255,255,255,1)',
          isCastShadow: false,
          isFllowCamera: false
        },
        {
          bias: 0.0001,
          show: true,
          type: 'ambientLight',
          angle: 60,
          color: 'rgba(255,255,255,1)',
          focus: 1,
          index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
          radius: 100,
          target: [0, 0, 0],
          mapSize: '2048,2048',
          rotateX: -50,
          rotateY: -180,
          distance: 1000,
          isHelper: false,
          position: [1000, 1000, 1000],
          skyColor: 'rgba(255,255,255,1)',
          tabsName: '环境光',
          intensity: 2.5,
          groundColor: 'rgba(255,255,255,1)',
          isCastShadow: true,
          isFllowCamera: false
        }
        // {
        //   bias: 0.0001,
        //   show: true,
        //   type: 'directionalLight',
        //   angle: 60,
        //   color: 'rgb(31, 135, 232)',
        //   focus: 1,
        //   index: '9205d0310ab442549011a694e2140573',
        //   radius: 100,
        //   target: [0, 0, 0],
        //   mapSize: '2048,2048',
        //   rotateX: 90,
        //   rotateY: 45.2,
        //   distance: 30000,
        //   isHelper: false,
        //   position: [1000, 1000, 1000],
        //   skyColor: 'rgba(255,255,255,1)',
        //   tabsName: '灯光1',
        //   intensity: 1,
        //   groundColor: 'rgba(255,255,255,1)',
        //   isCastShadow: true,
        //   isFllowCamera: false
        // }
      ],
      fog: {
        isOpen: false,
        color: `rgba(210, 210, 210, 1)`,
        near: 1,
        far: 10000
      },
      atmosphere: {
        toneMappingMode: 'ACES_FILMIC',
        toneMappingExposure: 4,
        dayOfYear: 190,
        timeOfDay: 8.5,
        speed: 0,
        enabledAnimation: true
      },
      skyCloud: {
        speed: 50,
        quality: 'medium',
        angle: 0,
        coverage: 0.3,
        cloudLayer: [
          {
            enabled: true,
            channel: 'r',
            altitude: 2000,
            height: 650,
            densityScale: 0.2,
            shapeAmount: 1,
            shapeDetailAmount: 1,
            weatherExponent: 1,
            shapeAlteringBias: 0.35,
            coverageFilterWidth: 0.6,
            shadow: true
          },
          {
            enabled: true,
            channel: 'g',
            altitude: 3000,
            height: 1200,
            densityScale: 0.2,
            shapeAmount: 1,
            shapeDetailAmount: 1,
            weatherExponent: 1,
            shapeAlteringBias: 0.35,
            coverageFilterWidth: 0.6,
            shadow: true
          },
          {
            enabled: true,
            channel: 'b',
            altitude: 4500,
            height: 500,
            densityScale: 0.003,
            shapeAmount: 0.4,
            shapeDetailAmount: 0,
            weatherExponent: 1,
            shapeAlteringBias: 0.35,
            coverageFilterWidth: 0.5
          }
        ]
      },
      // skyCloud: {
      //   isOpen: true,
      //   enabled: true,
      //   type: 'sky',
      //   imageUrl: 'version-test/assets/scene/skyTextures/',
      //   skyType: 'dynamic', // 动态云
      //   cloudType: 2, // 0: 高层云 1: 双层云 2：积云 3：积雨云
      //   cloudy: 0.5, // 云层密度 范围[0, 1]
      //   speed: 0.05, // 速度 风速 范围[0, 1]
      //   angle: 0, // 风向角度 范围[0, 360]
      //   enableSunLight: false, // 是否启用太阳光
      //   enableCloud: true, // 是否启用云效果
      //   time: 10, // 时间（单位时） 范围[0, 24] 日出6， 日落18
      //   exposure: 1, // 曝光等级
      //   height: 1100, // 云层高度
      //   thickness: 0.9 // 云厚度 范围[0, 10]
      // },
      skyType: 'skyCloud',
      renderer: {
        toneMapping: 'Linear',
        colorSpace: 'SRGBTransfer',
        shadowEnabled: true,
        exposure: 1
      },
      postProcessing: {
        enabled: false,
        ssrEnabled: false,
        ssrDistance: 0,
        ssrThickness: 0,
        ssaoEnabled: false,
        ssaoRadius: 5,
        ssaoMinDistance: 0.001,
        ssaoMaxDistance: 10,
        dofEnabled: false,
        dofFocus: 50,
        dofAperture: 0.025,
        dofMaxblur: 0.01,
        unrealBloomEnabled: false,
        bloomStrength: 0.6,
        bloomRadius: 0.7,
        bloomThreshold: 0.7,
        // lutEnabled: false,
        // lutIntensity: 1,
        // lutType: 'Lenox 340',
        // lutUrl: 'version-test/assets/scene/lut',
        colorCorrectionEnbled: false,
        colorExposure: 0,
        colorBrightness: 0,
        colorContrast: 0,
        colorSaturation: 0,
        coloTemperature: 0,
        colorTint: 0,
        colorHue: 0,
        smaaEnabled: true,
        outlineEnabled: true,
        gammaEnabled: false
      },
      spaceEffect: [],
      camera: {
        autoRotate: false,
        fov: 45,
        distanceMin: 1,
        distanceMax: 3000,
        viewDistanceMin: 1,
        viewDistanceMax: 50000,
        inclinationAngleMin: -90,
        inclinationAngleMax: 90,
        rotationAngleLimited: false,
        rotationAngleMin: -180,
        rotationAngleMax: 180,
        flyInterval: 0,
        dollySpeed: 0.05,
        truckSpeed: 1,
        polarRotateSpeed: 1,
        azimuthRotateSpeed: 1,
        dampingFactor: 0.5,
        draggingDampingFactor: 0.25
      }
    },
    maptalksMap: {
      extent: {
        ymin: 0,
        xmin: 0,
        ymax: 90,
        xmax: 180
      },
      options: {
        scaleControl: false,
        shadow: {
          type: 'esm',
          enable: true,
          quality: 'high',
          opacity: 0.6,
          color: 'rgb(0,0,0)',
          blurOffset: 1
        },
        overviewControl: false,
        centerCross: true,
        attribution: false,
        zoomControl: false,
        spatialReference: {},
        lights: {
          directional: {
            color: [1, 1, 1],
            direction: [0.13, 0.2, -0.37]
          },
          ambient: {
            luminance: 0,
            orientation: 0,
            exposure: 1,
            resource: {
              prefilterCubeSize: 512,
              url: ''
            },
            hsv: [0, 0, 0]
          }
        },
        specialEffects: {
          ssr: {
            enable: false
          },
          ssao: {
            bias: 0.5,
            enable: true,
            radius: 0.5,
            intensity: 1
          },
          bloom: {
            enable: true,
            factor: 0.5,
            radius: 0.5,
            threshold: 0.5
          },
          enable: true,
          outline: {
            enable: false
          },
          sharpen: {
            enable: false,
            factor: 0
          },
          antialias: {
            taa: true,
            enable: true
          }
        },
        viewpoint: {
          isAutoRotate: false,
          zoom: [0, 22],
          isRotate: true,
          maxPitch: 88.5,
          minExtent: [-180, -90],
          maxExtend: [180, 180],
          roamGap: 5,
          flyTime: 1,
          roams: [
            {
              // 偏转角
              bearing: 3.22,
              // 坐标
              center: [104.41534288, 37.07580914],
              // 缩放层级
              zoom: 3.8,
              // 俯仰角
              pitch: 0,
              // 间隔时间
              gap: 0,
              // 持续时间
              duration: 1.5
            }
          ]
        }
      }
    },
    layers: [
      {
        name: '底图',
        dataType: 'base',
        areaCode: null,
        enable: true,
        layers: baseConfig
      }
    ],
    earth: {
      atmosphere: 'outside', // outside: 外部大气层, inside: 内部大气层,both: 外部和内部大气层, none: 没有大气层
      effects: [
        {
          type: 'plane',
          config: {
            dataType: 'pic', // pic: 图片, tile: 瓦片
            canvasFilter:
              'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
            texturl:
              'https://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
            showText: true,
            sourceUrl:
              'http://10.0.3.243:60034/version-test/48422569-0d08-4824-a263-7a6affb8b9b8.jpg',
            isaddNormal: true
          }
        },
        // {
        //   type: 'pointArea',
        //   config: {
        //     land: {
        //       size: 2,
        //       interval: 10,
        //       color: '#ffffff',
        //       opacity: 1,
        //       height: 1000
        //     },
        //     sea: {
        //       size: 2,
        //       interval: 10,
        //       color: '#0000ff',
        //       opacity: 1,
        //       height: 1000
        //     }
        //   }
        // },
        // {
        //   type: 'vec',
        //   config: {
        //     land: {
        //       url: '',
        //       type: 'pic', // pic or color
        //       color: '#00073B',
        //       opacity: 1
        //     },
        //     sea: {
        //       url: '',
        //       type: 'pic', // pic or color
        //       color: '#062CBC',
        //       opacity: 1
        //     },
        //     isaddNormal: false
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
        {
          type: 'cloud',
          config: {
            radius: 180500,
            cloudUrl: skycloud,
            speed: 1,
            opacity: 0.3,
            direction: 0
          }
        }
      ]
    }
  }
];

export const v3CityData = [
  {
    environment: {
      ambient: {
        HDR: 'version-test/cityScene/1407972111/7f696985-8f7c-4361-847a-c8ab459a51d7.hdr'
      },
      lights: [
        {
          skyColor: 'rgba(255,255,255,1)',
          mapSize: '2048,2048',
          color: 'rgb(255, 255, 255)',
          distance: 5000,
          show: true,
          focus: 1,
          index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
          isCastShadow: false,
          type: 'directionalLight',
          target: [0, 0, 0],
          shadowArea: 25000,
          tabsName: '平行光',
          intensity: 2,
          bias: 0.0001,
          groundColor: 'rgba(255,255,255,1)',
          angle: 60,
          position: [1000, 1000, 1000],
          radius: 100,
          isFllowCamera: false,
          rotateX: -69.2,
          rotateY: 101.5,
          isHelper: false
        },
        {
          skyColor: 'rgba(255,255,255,1)',
          mapSize: '2048,2048',
          color: 'rgba(255,255,255,1)',
          distance: 1000,
          show: true,
          focus: 1,
          index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
          isCastShadow: true,
          type: 'ambientLight',
          target: [0, 0, 0],
          tabsName: '环境光',
          intensity: 2.5,
          bias: 0.0001,
          groundColor: 'rgba(255,255,255,1)',
          angle: 60,
          position: [1000, 1000, 1000],
          radius: 100,
          isFllowCamera: false,
          rotateX: -50,
          rotateY: -180,
          isHelper: false
        }
      ],
      sky: {
        skyType: 'atmosphere',
        skyBox: {
          backgroundUrl: 'version-test/36729564-0662-47e1-8666-6550b7f9c0a3.jpg',
          backgroundColor: 'rgb(36, 49, 94)',
          isOpen: true,
          enable: true,
          skyboxData: {
            img: [
              'version-test/cityScene/1407968381/right_81e70256-20b9-4d44-bdc0-623db58d1ffe.jpg',
              'version-test/cityScene/1407968381/left_5d7a5679-f3db-407d-b612-79632ef244d2.jpg',
              'version-test/cityScene/1407968381/bottom_baf183f5-bdad-47e1-ae65-4b2c86523b7a.jpg',
              'version-test/cityScene/1407968381/top_884e9986-6914-41de-a18f-4324202fa486.jpg',
              'version-test/cityScene/1407968381/front_a9e4eac7-ac15-4827-9572-20e319e6ca82.jpg',
              'version-test/cityScene/1407968381/back_278870ee-dc2c-494c-837c-b4c595556a6e.jpg'
            ],
            name: 'skyImgFolder.zip'
          },
          backgroundType: '天空盒'
        },
        atmosphere: {
          toneMappingMode: 'ACES_FILMIC',
          dayOfYear: 190,
          toneMappingExposure: 4,
          enabledAnimation: true,
          speed: 0,
          timeOfDay: 8.5,
          skyCloud: {
            coverage: 0.3,
            angle: 0,
            speed: 50,
            cloudLayer: [
              {
                altitude: 2000,
                shapeAmount: 1,
                shapeDetailAmount: 1,
                coverageFilterWidth: 0.6,
                shadow: true,
                densityScale: 0.2,
                channel: 'r',
                weatherExponent: 1,
                shapeAlteringBias: 0.35,
                enabled: true,
                height: 650
              },
              {
                altitude: 3000,
                shapeAmount: 1,
                shapeDetailAmount: 1,
                coverageFilterWidth: 0.6,
                shadow: true,
                densityScale: 0.2,
                channel: 'g',
                weatherExponent: 1,
                shapeAlteringBias: 0.35,
                enabled: true,
                height: 1200
              },
              {
                altitude: 4500,
                shapeAmount: 0.4,
                shapeDetailAmount: 0,
                coverageFilterWidth: 0.5,
                densityScale: 0.003,
                channel: 'b',
                weatherExponent: 1,
                shapeAlteringBias: 0.35,
                enabled: true,
                height: 500
              }
            ],
            quality: 'medium'
          }
        }
      },
      earthAtmosphere: 'outside'
    },
    maptalksMap: {
      viewpoint: {
        roams: [
          {
            duration: 1.5,
            bearing: 3.22,
            center: [104.41534288, 37.07580914],
            gap: 0,
            zoom: 3.8,
            pitch: 0
          }
        ],
        isRotate: true,
        roamGap: 5,
        isAutoRotate: false,
        maxPitch: 88.5,
        minExtent: [-180, -90],
        flyTime: 1,
        zoom: [0, 22],
        maxExtend: [180, 180]
      }
    },
    layers: [
      {
        name: 'fun地球',
        dataType: 'base',
        enable: true,
        layers: v3BaseConfig
      }
    ]
  }
];

// const testData = [
//   // 用户自定义增加数据，自定义增删改
//   { name: '我的数据', dataType: 'custom', enable: true, areaCode: null, layers: [] },
//   // 用户从fun城市选择的城市数据，自定义增删改
//   { name: 'fun城市', dataType: 'system', enable: true, areaCode: 110100, layers: [] },
//   // 系统默认数据，默认生成，不可删除，可编辑
//   { name: '底图', dataType: 'base', enable: true, areaCode: null, layers: [] }
// ];
