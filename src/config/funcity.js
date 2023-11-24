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
        {
          index: '4dd07431-99e4-4dd8-9393-073c52705685',
          tabsName: '灯光1',
          show: true,
          type: 'spotLight',
          intensity: 1,
          color: `rgba(255,255,255,1)`,
          skyColor: `rgba(255,255,255,1)`,
          groundColor: `rgba(255,255,255,1)`,
          distance: 3000,
          rotateY: -180,
          rotateX: -50,
          angle: 60,
          position: [1000, 1000, 1000],
          target: [0, 0, 0],
          isFllowCamera: false,
          isCastShadow: true,
          bias: 0.0001,
          mapSize: '2048,2048',
          radius: 100,
          focus: 1,
          isHelper: true
        },
        {
          index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
          tabsName: '灯光2',
          show: true,
          type: 'directionalLight',
          intensity: 0.2,
          color: `rgba(255,255,255,1)`,
          skyColor: `rgba(255,255,255,1)`,
          groundColor: `rgba(255,255,255,1)`,
          distance: 1000,
          rotateY: -45,
          rotateX: -45,
          angle: 60,
          position: [1000, 1000, 1000],
          shadowArea: 512,
          target: [0, 0, 0],
          isFllowCamera: false,
          isCastShadow: false,
          bias: 0.0001,
          mapSize: '2048,2048',
          radius: 100,
          focus: 1,
          isHelper: true
        },
        {
          index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
          tabsName: '灯光3',
          show: true,
          type: 'ambientLight',
          intensity: 0.8,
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
        enabled: true,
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
        xmin: 114.37922143009291,
        ymin: 22.720094133747324,
        xmax: 114.44939595774372,
        ymax: 22.78289618766175
      },
      options: {
        centerCross: true,
        attribution: false,
        zoomControl: false,
        scaleControl: false,
        overviewControl: false,
        lights: {
          directional: {
            direction: [0.13, 0.2, -0.37],
            color: [1, 0.6352941176470588, 0.40784313725490196]
          },
          ambient: {
            resource: { url: '', prefilterCubeSize: 512 },
            exposure: 1,
            hsv: [0, 0, 0],
            orientation: 0,
            luminance: 0
          }
        },
        spatialReference: {},
        center: { x: 114.38238985, y: 22.72285395 },
        zoom: 18.249521605302057,
        bearing: 47.920734132529674,
        pitch: 79.70000000000002
      }
    },
    layers: [
      {
        type: 'threeLayer',
        id: 'threeLayer01',
        models: [
          {
            type: 'model',
            id: '网格地面1',
            name: '网格地面1',
            options: {
              isLock: false,
              visible: true,
              renderOrder: 0,
              isBloom: false,
              animation: false,
              isLoop: false,
              castShadow: true,
              receiveShadow: true,
              position: [0, 0, 0],
              opacity: 1,
              uvMap: [],
              scale: [1, 1, 1],
              rotation: [0, 0, 0],
              envmapUrl: [],
              isFloorCutting: false,
              floors: [],
              displayMode: '网格地面1',
              index: '网格地面1',
              url: 'version-test/assets/publicResource/publicModel/model/24/ground.glb'
            },
            index: '网格地面1',
            title: '网格地面1',
            path: 'version-test/assets/publicResource/publicModel/model/24/ground.glb',
            loaded: true,
            objId: 20923,
            coordType: 0
          }
        ]
      },
      {
        type: 'TileLayer',
        id: 'base',
        options: {
          urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
          subdomains: ['a', 'b', 'c', 'd'],
          attribution:
            '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>',
          fadeAnimation: true,
          visible: true
        }
      },
      {
        type: 'PointLayer',
        id: 'point',
        options: {},
        ftOptions: {
          '0_22': {
            renderType: '常规点',
            style: {
              // 透明度
              markerFillOpacity: 1,
              // 离地高度
              altitude: 0,
              // 效果设置
              ftMarkerType: 0, // 0矢量/1图片/2模型

              // 矢量
              // 图形
              markerType: null, // ellipse, cross, x, diamond, bar, square, triangle, pin, pie, rectangle
              // 填充
              markerFill: [0.53, 0.77, 0.94, 1],
              // 宽度
              markerWidth: 20,
              // 高度
              markerHeight: 20,
              // 描边宽度
              markerLineWidth: 1,
              // 描边
              markerLineColor: [0.2, 0.29, 0.39, 1],
              // 泛光
              markerBloom: false,
              // 随视图缩放
              fitView: false,
              // 总是在最前面
              bringToTop: false,
              // 图片
              // 填充
              markerFile: ''
              // 宽度
              // markerWidth: 20,
              // 高度
              // markerHeight: 20,
              // 颜色叠加
              // markerFill: [0.53, 0.77, 0.94, 1],
              // 泛光
              // markerBloom: false,
              // 随视图缩放
              // fitView: false,
              // 总是在最前面
              // bringToTop: false
            }
          }
        },
        url: '',
        geometries: []
      },
      {
        type: 'LineLayer',
        id: 'line',
        options: {},
        ftOptions: {
          '0_22': {
            renderType: '普通线', // 普通线、管状线
            style: {
              // 透明度
              opacity: 1,
              // 离地高度
              altitude: 0,

              // 线宽
              lineWidth: 5,
              // 颜色
              color: '#fff',
              // 填充
              fill: null,
              // x轴缩放
              repeatX: 1,
              // y轴缩放
              repeatY: 1,
              // 速度
              speed: 0.0001,
              // 发光
              bloom: false
            }
          }
        },
        url: ''
      },
      {
        type: 'GeoJSONVectorTileLayer',
        id: 'geojson_2cf0c',
        options: {
          data: {
            type: 'FeatureCollection',
            name: 'xian',
            crs: {
              type: 'name',
              properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }
            },
            features: [
              {
                type: 'Feature',
                properties: {
                  L_ID: 16917615,
                  MESH: 556798355,
                  L_LM_ID: 16917332,
                  R_LM_ID: 16917333,
                  ST_ID: 51888423,
                  L_TYPE: '1',
                  L_NO: -1,
                  DIRECTION: 2,
                  T_DRCT: '1',
                  WIDTH: 3.82,
                  STATUS: 1,
                  S_WIDTH: 3.8,
                  E_WIDTH: 3.75,
                  TOLL: 2,
                  CROSSFLAG: 0,
                  MEMO: null
                },
                geometry: {
                  type: 'MultiLineString',
                  coordinates: [
                    [
                      [114.38964315828066, 22.71820328463424, 0],
                      [114.38962642760114, 22.718203160594136, 0],
                      [114.38960991254598, 22.718202688003508, 0],
                      [114.38959339640878, 22.718202215586956, 0],
                      [114.38957688113156, 22.71820176213614, 0],
                      [114.38955753918249, 22.718201245888636, 0],
                      [114.38953819831578, 22.718200729463, 0],
                      [114.38951885745688, 22.718200213041076, 0],
                      [114.3894995165905, 22.718199697119154, 0],
                      [114.38948017572429, 22.7181991806865, 0],
                      [114.38946083377604, 22.71819866442729, 0],
                      [114.389441493753, 22.718198125693437, 0],
                      [114.38942473897741, 22.718197647667903, 0],
                      [114.38940798420198, 22.718197170148983, 0],
                      [114.38939122943435, 22.71819669212601, 0],
                      [114.38937447465919, 22.718196214603587, 0],
                      [114.38935738374725, 22.718195726737076, 0],
                      [114.38934029175327, 22.718195239552912, 0],
                      [114.38932320084166, 22.718194752191135, 0],
                      [114.38930610890446, 22.71819427933958, 0],
                      [114.3892867679774, 22.71819376589862, 0],
                      [114.3892674270543, 22.718193252458363, 0],
                      [114.38924808504538, 22.718192739696914, 0],
                      [114.38922874412262, 22.71819222625197, 0],
                      [114.38920940211786, 22.718191712980484, 0],
                      [114.38919006119158, 22.71819120003623, 0],
                      [114.38917071979924, 22.718190693867015, 0],
                      [114.38915137912993, 22.718190180570016, 0],
                      [114.38913203737859, 22.718189667954842, 0],
                      [114.38911269671344, 22.718189154656194, 0],
                      [114.38909335604653, 22.71818864186209, 0],
                      [114.38907401429572, 22.71818812923989, 0],
                      [114.38905467362913, 22.718187615932717, 0],
                      [114.38903533100248, 22.718187143299044, 0],
                      [114.38901904780867, 22.718186769846398, 0],
                      [114.38900276461499, 22.7181863958837, 0],
                      [114.3889864803393, 22.71818602260352, 0],
                      [114.3889701971459, 22.718185648637505, 0],
                      [114.38895391395289, 22.718185275178406, 0]
                    ]
                  ]
                }
              }
            ]
          },
          spatialReference: null,
          style: [
            {
              filter: true,
              renderPlugin: {
                dataConfig: { type: 'point' },
                sceneConfig: {
                  collision: true,
                  fading: false,
                  depthFunc: 'always'
                },
                type: 'icon'
              },
              symbol: {
                markerType: 'ellipse',
                markerFill: '#1bbc9b',
                markerHeight: 21,
                markerWidth: 21
              }
            },
            {
              filter: true,
              renderPlugin: {
                dataConfig: { type: 'line' },
                sceneConfig: {},
                type: 'line'
              },
              symbol: {
                lineColor: '#E2E2E2',
                lineOpacity: 1,
                lineWidth: 2
              }
            },
            {
              filter: true,
              renderPlugin: {
                dataConfig: { type: 'fill' },
                type: 'fill'
              },
              symbol: { polygonFill: '#577570' }
            }
          ]
        }
      }
    ]
  }
];

export const cityData1 = [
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
        {
          index: '4dd07431-99e4-4dd8-9393-073c52705685',
          tabsName: '聚光灯',
          show: true,
          type: 'spotLight',
          intensity: 1,
          color: `rgba(255,255,255,1)`,
          skyColor: `rgba(255,255,255,1)`,
          groundColor: `rgba(255,255,255,1)`,
          distance: 3000,
          rotateY: -180,
          rotateX: -50,
          angle: 60,
          position: [1000, 1000, 1000],
          target: [0, 0, 0],
          isFllowCamera: false,
          isCastShadow: true,
          bias: 0.0001,
          mapSize: '2048,2048',
          radius: 100,
          focus: 1,
          isHelper: true
        },
        {
          index: '43635eb4-3d1e-4023-8ab3-8a32f6dacdd1',
          tabsName: '平行光',
          show: true,
          type: 'directionalLight',
          intensity: 0.2,
          color: `rgba(255,255,255,1)`,
          skyColor: `rgba(255,255,255,1)`,
          groundColor: `rgba(255,255,255,1)`,
          distance: 1000,
          rotateY: -45,
          rotateX: -45,
          angle: 60,
          position: [1000, 1000, 1000],
          shadowArea: 512,
          target: [0, 0, 0],
          isFllowCamera: false,
          isCastShadow: false,
          bias: 0.0001,
          mapSize: '2048,2048',
          radius: 100,
          focus: 1,
          isHelper: true
        },
        {
          index: 'c895b298-bbb7-40a1-b7d0-5df166535e3f',
          tabsName: '环境光',
          show: true,
          type: 'ambientLight',
          intensity: 0.8,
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
        ymin: 22.720094133747324,
        xmin: 114.37922143009291,
        ymax: 22.78289618766175,
        xmax: 114.44939595774372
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
        bearing: 47.920734132529674,
        center: {
          x: 114.38238985,
          y: 22.72285395
        },
        zoom: 18.249521605302057,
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
        overviewControl: false,
        centerCross: true,
        attribution: false,
        zoomControl: false,
        pitch: 79.70000000000002,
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
          antialias: {
            enable: true,
            taa: true
          },
          ssr: {
            enable: true
          },
          ssao: {
            enable: true,
            bias: 0.03,
            radius: 0.08,
            intensity: 1.5
          },
          sharpen: {
            enable: false,
            factor: 0.2
          },
          bloom: {
            enable: true,
            factor: 1,
            threshold: 0,
            radius: 1
          },
          outline: {
            enable: true
          }
        },
        viewpoint: {
          isAutoRotate: false,
          zoom: [0, 18],
          isRotate: true,
          maxPitch: 90,
          minExtent: [0, -90],
          maxExtend: [180, 90],
          roamGap: 5,
          flyTime: 1,
          roams: []
        }
      }
    },
    layers: [
      {
        type: 'threeLayer',
        id: 'threeLayer01',
        models: []
      },
      {
        type: 'TileLayer',
        id: 'base',
        options: {
          urlTemplate: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
          subdomains: ['a', 'b', 'c', 'd'],
          // eslint-disable-next-line no-useless-escape
          attribution: `&copy; <a href=\'http://osm.org\'>OpenStreetMap</a> contributors, &copy; <a href=\'https://carto.com/\'>CARTO</a>`,
          fadeAnimation: true,
          visible: true
        }
      }
    ]
  }
];
