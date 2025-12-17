/* eslint-disable sonarjs/no-duplicate-string */
// 默认底图配置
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
      url: 'http://10.0.3.243:60034/version-test/f3d83509-6d5e-45e4-a66c-ba3967f46d64.jpg',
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
      height: 5,
      opacity: 0.3,
      speed: 1,
      direction: 0
    }
  }
];

export const v3CityData = [
  {
    environment: {
      ambient: {
        HDR: 'version-test/cityScene/1407972605/b01a5f70-ba44-4ad9-85a8-1f6cbed4aa6c.hdr',
        intensity: 0.08
      },
      lights: [
        {
          skyColor: 'rgba(255,255,255,1)',
          mapSize: '2048,2048',
          color: 'rgb(169, 169, 169)',
          distance: 5000,
          show: true,
          focus: 1,
          index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
          isCastShadow: false,
          type: 'directionalLight',
          target: [113.32686255, 23.12650361, 100],
          shadowArea: 25000,
          tabsName: '平行光',
          intensity: 1,
          bias: 0.0001,
          groundColor: 'rgba(255,255,255,1)',
          angle: 60,
          position: [1000, 1000, 1000],
          radius: 100,
          isFllowCamera: false,
          rotateX: -90,
          rotateY: 4,
          isHelper: false
        },
        {
          skyColor: 'rgba(255,255,255,1)',
          mapSize: '2048,2048',
          color: 'rgba(255,255,255,1)',
          distance: 1000,
          show: false,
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
          toneMappingMode: 0,
          dayOfYear: 1,
          toneMappingExposure: 6.42,
          enabledAnimation: true,
          speed: 0,
          timeOfDay: 15,
          skyLightIntensity: 0.8,
          sunLightIntensity: 0.9,
          skyCloud: {
            coverage: 0.23,
            angle: 185,
            speed: 10,
            cloudLayer: [
              {
                altitude: 2200,
                shapeAmount: 1,
                shapeDetailAmount: 1,
                coverageFilterWidth: 0.6,
                shadow: true,
                densityScale: 0.2,
                channel: 'r',
                weatherExponent: 1,
                shapeAlteringBias: 0.35,
                enabled: true,
                height: 1000
              },
              {
                altitude: 3600,
                shapeAmount: 1,
                shapeDetailAmount: 1,
                coverageFilterWidth: 0.6,
                shadow: true,
                densityScale: 0.2,
                channel: 'b',
                weatherExponent: 1,
                shapeAlteringBias: 0.35,
                enabled: false,
                height: 300
              },
              {
                altitude: 5800,
                shapeAmount: 0.4,
                shapeDetailAmount: 0,
                coverageFilterWidth: 0.5,
                densityScale: 0.003,
                channel: 'b',
                weatherExponent: 1,
                shapeAlteringBias: 0.35,
                enabled: true,
                height: 650
              }
            ],
            quality: 'high'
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
