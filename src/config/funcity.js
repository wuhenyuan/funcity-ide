// 默认底图配置
export const baseConfig = [
  {
    type: 'TileLayer',
    name: '底图',
    enable: true,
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

export const cityData = [
  {
    environment: {
      skyBox: {
        skyType: 'sphere',
        type: 'skyBox',
        imageType: 'default',
        texture: 'version-test/assets/scene/skyBox/lightsky.jpg',
        image: '',
        position: [0, 0, 0],
        rotateY: 0,
        radius: 6000,
        distance: 10000,
        cloudSpeed: 0.02,
        cloudScale: 2.1,
        cloudInt: 0.5,
        skycolor1: '#336699',
        skycolor2: '#66b2ff',
        color: `rgba(210,210,210,1)`,
        envSourceUrl: 'version-test/assets/scene/envmap'
      },
      lights: [
        // {
        //   index: '4dd07431-99e4-4dd8-9393-073c52705685',
        //   tabsName: '聚光灯',
        //   show: true,
        //   type: 'spotLight',
        //   intensity: 1,
        //   color: `rgba(255,255,255,1)`,
        //   distance: 3000,
        //   angle: 60,
        //   position: [118.32456820033121, 17.984269504080686, 1000],
        //   target: [111.87673217139923, 25.379466707036812, 0],
        //   isCastShadow: false,
        //   bias: 0.0001,
        //   mapSize: '2048,2048',
        //   radius: 100,
        //   focus: 1,
        //   isHelper: true
        // },
        {
          index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
          tabsName: '平行光',
          show: true,
          type: 'directionalLight',
          intensity: 2,
          color: `rgba(255,255,255,1)`,
          skyColor: `rgba(255,255,255,1)`,
          groundColor: `rgba(255,255,255,1)`,
          distance: 50000,
          rotateY: -45,
          rotateX: -45,
          angle: 60,
          position: [1000, 1000, 1000],
          shadowArea: 25000,
          target: [108.19, 30.42, 0],
          isFllowCamera: false,
          isCastShadow: false,
          bias: 0.0001,
          mapSize: '2048,2048',
          radius: 100,
          focus: 1,
          isHelper: false
        },
        {
          index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
          tabsName: '环境光',
          show: true,
          type: 'ambientLight',
          intensity: 1.5,
          color: `rgba(255,255,255,1)`,
          skyColor: `rgba(255,255,255,1)`,
          groundColor: `rgba(255,255,255,1)`,
          distance: 1000,
          rotateY: -180,
          rotateX: -50,
          angle: 60,
          position: [1000, 1000, 1000],
          target: [0, 0, 0],
          isFllowCamera: false,
          isCastShadow: true,
          bias: 0.0001,
          mapSize: '2048,2048',
          focus: 1,
          radius: 100,
          isHelper: true
        }
      ],
      fog: {
        isOpen: false,
        color: `rgba(210,210,210,1)`,
        near: 1,
        far: 10000
      },
      skyCloud: {
        isOpen: false,
        type: 'sky',
        skyType: 'dynamic',
        cloudType: 1,
        cloudy: 0.52,
        speed: 0.04,
        angle: 0,
        enableSunLight: true,
        enableCloud: true,
        time: 9.5,
        exposure: 1,
        height: 1500,
        thickness: 0.8
      },
      renderer: {
        envType: 'neutral',
        envHdr: '',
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
        bloomStrength: 5,
        bloomRadius: 0,
        bloomThreshold: 0.3,
        lutEnabled: false,
        lutIntensity: 1,
        lutType: 'Lenox 340',
        lutUrl: 'version-test/assets/scene/lut',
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
          opacity: 1,
          color: 'rgb(0,0,0)',
          blurOffset: 1
        },
        ambient: {
          HDR: '',
          hue: 0,
          saturability: 0,
          brightness: 0,
          exposure: 1,
          orientation: 0,
          quality: 512
        },
        skybox: {
          enable: true,
          mode: 0,
          level: 0,
          brightness: 0
        },
        // 重构天空盒 改为背景设置 类型(颜色、天空盒)
        // 天空盒只能上传6张图zip
        skyBox: {
          enable: true,
          skyboxData: {
            img: [
              'version-test/cityScene/1407967842/right_40f3d5af-4df0-4fc9-b56d-c3ecbfc94de6.jpg',
              'version-test/cityScene/1407967842/left_82f6a6c8-0bca-4629-b3a7-1f60f93566d9.jpg',
              'version-test/cityScene/1407967842/bottom_85f948b9-fa7d-49fb-81d3-575a3b696420.jpg',
              'version-test/cityScene/1407967842/top_e4aa793a-282c-4255-b09a-a0bc2d51719b.jpg',
              'version-test/cityScene/1407967842/front_94b023e8-92ec-4e16-89e3-ac4ccb5979e8.jpg',
              'version-test/cityScene/1407967842/back_08e62aec-8a91-474b-b70a-d83b0ba51865.jpg'
            ],
            name: 'bd8fa364-cdec-4df5-9a43-1a4f78b73695.zip'
          },
          backgroundUrl:
            'version-test/cityScene/1407967842/right_40f3d5af-4df0-4fc9-b56d-c3ecbfc94de6.jpg',
          backgroundType: '天空盒',
          backgroundColor: 'rgb(255, 138, 102)'
        },
        overviewControl: false,
        centerCross: true,
        attribution: false,
        zoomControl: false,
        spatialReference: {},
        dirctionLight: {
          dirctionX: -0.35,
          dirctionY: -0.35,
          dirctionZ: -0.55,
          color: 'rgb(255,255,255)'
        },
        lights: {
          directional: {
            color: [1, 0.6352941176470588, 0.40784313725490196],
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
          enable: true,
          // 抗锯齿
          antialias: {
            enable: true,
            taa: true
          },
          // 反射
          ssr: {
            enable: false
          },
          // 环境光遮蔽阴影
          ssao: {
            enable: false,
            bias: 0.03,
            radius: 0.08,
            intensity: 1.5
          },
          // 锐化
          sharpen: {
            enable: false,
            factor: 0.2
          },
          // 泛光
          bloom: {
            enable: true,
            factor: 1,
            threshold: 0,
            radius: 1
          },
          outline: {
            enable: false
          }
        },
        viewpoint: {
          isAutoRotate: false,
          zoom: [4.7, 22],
          isRotate: true,
          maxPitch: 88.5,
          minExtent: [78.73, 10.11],
          maxExtend: [130.86, 60.04],
          roamGap: 5,
          flyTime: 1,
          roams: [
            {
              // 偏转角
              bearing: 3.22,
              // 坐标
              center: [104.41534288, 37.07580914],
              // 缩放层级
              zoom: 4.73,
              // 俯仰角
              pitch: 9.45,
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
