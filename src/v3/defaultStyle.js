export default [
  {
    type: 'baseMap',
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
      url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729',
      token: ''
    }
  },
  {
    type: 'building',
    rightSideOptions: {
      maxZoom: 22,
      minZoom: 0,
      renderType: 'building',
      renderOrder: 0,
      planStyle: {
        altitudeAddkey: 'height',
        altitude: 0,
        heightKey: 'height',
        heightVal: 1,
        fill: {
          mode: 'color',
          opacity: 1,
          colorRule: {
            field: null,
            fieldType: 'number',
            stops: [
              {
                key: 0,
                color: 'rgb(233,133,233)'
              }
            ]
          },
          textureRule: {
            colorAdd: false,
            field: null,
            fieldType: 'number',
            uvMode: 'stretch',
            lightAdd: false,
            stops: [
              {
                key: 0,
                sideUrl: '',
                topUrl: '',
                alphaUrl: ''
              },
              {
                key: 7,
                sideUrl: '',
                topUrl: '',
                alphaUrl: ''
              },
              {
                key: 13,
                sideUrl: '',
                topUrl: '',
                alphaUrl: ''
              }
            ]
          }
        }
      },
      buildingStyle: {
        altitudeAddkey: null,
        altitude: 1,
        opacity: 1,
        heightKey: 'height',
        heightVal: 1,
        fill: {
          mode: 'texture',
          opacity: 0.86,
          colorRule: {
            field: null,
            fieldType: 'number',
            stops: [
              {
                key: 0,
                color: 'rgb(233,133,233)'
              }
            ]
          },
          textureRule: {
            field: 'height',
            fieldType: 'number',
            uvMode: 'stretch',
            lightAdd: false,
            colorAdd: false,
            uvHeight: 30,
            uvOffset: [0, 0],
            stops: [
              {
                key: 0,
                topUrl: '',
                sideUrl:
                  'version-test/cityScene/1407972021/bd61b1bd-2059-46e3-aa52-0863a73e7509.png',
                alphaUrl: ''
              },
              {
                key: 20,
                sideUrl:
                  'version-test/cityScene/1407972021/c62deec3-e24c-4eba-b114-92c580f0313d.png',
                topUrl:
                  'version-test/cityScene/1407972021/d8960899-593c-422c-9a40-bd3e0d28b532.jpg',
                alphaUrl: ''
              },
              {
                key: 40,
                sideUrl:
                  'version-test/cityScene/1407972021/bdaa766a-df7b-451c-ba5e-c87d9076be43.jpg',
                topUrl:
                  'version-test/cityScene/1407972021/480ca93b-3b76-4d5b-9e53-6970a5e60f62.jpg',
                alphaUrl: ''
              },
              {
                key: 50,
                sideUrl:
                  'version-test/cityScene/1407972021/c51f1ee6-2f76-4662-a3f7-cb3e9ffa64ac.png',
                topUrl:
                  'version-test/cityScene/1407972021/23b8b68f-4093-4e48-b3e8-029d6910b496.jpg',
                alphaUrl: ''
              },
              {
                key: 80,
                sideUrl:
                  'version-test/cityScene/1407972021/1afc0d82-d819-4b52-845f-0af17127fa89.jpg',
                topUrl:
                  'version-test/cityScene/1407972021/b90eabf3-c844-476d-9d2f-db4cb26d64ea.jpg',
                alphaUrl: ''
              },
              {
                key: 100,
                sideUrl:
                  'version-test/cityScene/1407972021/1304f7a5-7b47-4971-a105-3ef354dd7df8.png',
                topUrl:
                  'version-test/cityScene/1407972021/4c13b730-555c-45f2-8be1-aa81d10ead02.jpg',
                alphaUrl: ''
              },
              {
                key: 180,
                sideUrl:
                  'version-test/cityScene/1407972021/f8ffb710-84b9-4f20-8221-818004802793.png',
                topUrl: '',
                alphaUrl: ''
              },
              {
                key: 190,
                sideUrl:
                  'version-test/cityScene/1407972021/cd12268b-f0d5-49da-85f6-862bf3762d56.png',
                topUrl:
                  'version-test/cityScene/1407972021/51e6b32f-fbd1-41a7-9ca6-3835974a7c05.jpg',
                alphaUrl: ''
              },
              {
                key: 200,
                sideUrl:
                  'version-test/cityScene/1407972021/157c726f-7d83-4d4a-a312-2449937608ee.png',
                topUrl:
                  'version-test/cityScene/1407972021/f1e35bba-603e-423e-8489-29da56a530b8.jpg',
                alphaUrl: ''
              },
              {
                key: 250,
                topUrl:
                  'version-test/cityScene/1407972021/c8f00d4c-8d37-45ba-a5f0-7015308dfc60.jpg',
                sideUrl:
                  'version-test/cityScene/1407972021/848593df-1418-442b-9744-757ca96a4f91.png',
                alphaUrl: ''
              },
              {
                key: 350,
                topUrl:
                  'version-test/cityScene/1407972021/c8f00d4c-8d37-45ba-a5f0-7015308dfc60.jpg',
                sideUrl:
                  'version-test/cityScene/1407972021/4b1fdcb3-452f-41c0-a392-7832972bea20.png',
                alphaUrl: ''
              },
              {
                key: 5000,
                topUrl:
                  'version-test/cityScene/1407972021/c8f00d4c-8d37-45ba-a5f0-7015308dfc60.jpg',
                sideUrl:
                  'version-test/cityScene/1407972021/c1c2d221-a3bf-4ac8-9b15-18b6f4c3be74.png',
                alphaUrl: ''
              }
            ]
          }
        }
      },
      windowFill: {
        enable: true,
        lightIntensity: 5,
        field: '',
        windowColor: 'rgb(255, 255, 255)',
        fieldType: 'number',
        stops: [
          {
            key: 0,
            windowUrl: 'version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png'
          },
          {
            key: 200,
            windowUrl: 'version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png'
          },
          {
            key: 400,
            windowUrl: 'version-test/cityScene/1407967924/88827969-d048-47d4-81b9-c8365a9bf303.png'
          }
        ],
        uvScale: [1, 1],
        uvOffset: [0.5, 0],
        uvSize: [10, 10],
        uvScroll: [0, 0]
      },
      aoMap: {
        intensity: 1.5,
        enable: true,
        url: 'version-test/cityScene/1407967924/060c1590-f801-49db-8d39-dbed5ae93001.png'
      },
      waterStyle: {
        waterColor: 'rgb(53,53,53)',
        altitudeAddkey: '无',
        altitude: 2,
        waveDepth: 0.5,
        baseStrength: 0.01,
        reflectionNormal:
          'version-test/cityScene/1407970246/34b8655b-84bd-43cf-949e-2af41fbc2e86.jpg',
        waveDensity: 2,
        directionDeg: 180,
        reflectionMap: 'version-test/cityScene/1407970246/7b9b6bea-d826-4d0c-8d3b-0ebfde9be1a2.png',
        speed: 1,
        baseOpacity: 1
      }
    }
  },
  {
    type: 'water',
    rightSideOptions: {
      maxZoom: 22,
      minZoom: 0,
      renderType: 'water',
      renderOrder: 0,
      planStyle: {
        altitudeAddkey: 'height',
        altitude: 10,
        heightKey: 'height',
        heightVal: 10,
        fill: {
          mode: 'color',
          opacity: 1,
          colorRule: {
            field: null,
            fieldType: 'number',
            stops: [
              {
                key: 0,
                color: 'rgb(233,133,233)'
              }
            ]
          },
          textureRule: {
            colorAdd: false,
            field: null,
            fieldType: 'number',
            uvMode: 'stretch',
            lightAdd: false,
            stops: [
              {
                key: 0,
                sideUrl: '',
                topUrl: '',
                alphaUrl: ''
              },
              {
                key: 7,
                sideUrl: '',
                topUrl: '',
                alphaUrl: ''
              },
              {
                key: 13,
                sideUrl: '',
                topUrl: '',
                alphaUrl: ''
              }
            ]
          }
        }
      },
      buildingStyle: {
        altitudeAddkey: null,
        altitude: 1,
        opacity: 1,
        heightKey: 'height',
        heightVal: 1,
        fill: {
          mode: 'texture',
          opacity: 0.86,
          colorRule: {
            field: null,
            fieldType: 'number',
            stops: [
              {
                key: 0,
                color: 'rgb(233,133,233)'
              }
            ]
          },
          textureRule: {
            field: 'height',
            fieldType: 'number',
            uvMode: 'stretch',
            lightAdd: false,
            colorAdd: false,
            uvHeight: 30,
            uvOffset: [0, 0],
            stops: [
              {
                key: 0,
                topUrl: '',
                sideUrl:
                  'version-test/cityScene/1407972021/bd61b1bd-2059-46e3-aa52-0863a73e7509.png',
                alphaUrl: ''
              },
              {
                key: 20,
                sideUrl:
                  'version-test/cityScene/1407972021/c62deec3-e24c-4eba-b114-92c580f0313d.png',
                topUrl:
                  'version-test/cityScene/1407972021/d8960899-593c-422c-9a40-bd3e0d28b532.jpg',
                alphaUrl: ''
              },
              {
                key: 40,
                sideUrl:
                  'version-test/cityScene/1407972021/bdaa766a-df7b-451c-ba5e-c87d9076be43.jpg',
                topUrl:
                  'version-test/cityScene/1407972021/480ca93b-3b76-4d5b-9e53-6970a5e60f62.jpg',
                alphaUrl: ''
              },
              {
                key: 50,
                sideUrl:
                  'version-test/cityScene/1407972021/c51f1ee6-2f76-4662-a3f7-cb3e9ffa64ac.png',
                topUrl:
                  'version-test/cityScene/1407972021/23b8b68f-4093-4e48-b3e8-029d6910b496.jpg',
                alphaUrl: ''
              },
              {
                key: 80,
                sideUrl:
                  'version-test/cityScene/1407972021/1afc0d82-d819-4b52-845f-0af17127fa89.jpg',
                topUrl:
                  'version-test/cityScene/1407972021/b90eabf3-c844-476d-9d2f-db4cb26d64ea.jpg',
                alphaUrl: ''
              },
              {
                key: 100,
                sideUrl:
                  'version-test/cityScene/1407972021/1304f7a5-7b47-4971-a105-3ef354dd7df8.png',
                topUrl:
                  'version-test/cityScene/1407972021/4c13b730-555c-45f2-8be1-aa81d10ead02.jpg',
                alphaUrl: ''
              },
              {
                key: 180,
                sideUrl:
                  'version-test/cityScene/1407972021/f8ffb710-84b9-4f20-8221-818004802793.png',
                topUrl: '',
                alphaUrl: ''
              },
              {
                key: 190,
                sideUrl:
                  'version-test/cityScene/1407972021/cd12268b-f0d5-49da-85f6-862bf3762d56.png',
                topUrl:
                  'version-test/cityScene/1407972021/51e6b32f-fbd1-41a7-9ca6-3835974a7c05.jpg',
                alphaUrl: ''
              },
              {
                key: 200,
                sideUrl:
                  'version-test/cityScene/1407972021/157c726f-7d83-4d4a-a312-2449937608ee.png',
                topUrl:
                  'version-test/cityScene/1407972021/f1e35bba-603e-423e-8489-29da56a530b8.jpg',
                alphaUrl: ''
              },
              {
                key: 250,
                topUrl:
                  'version-test/cityScene/1407972021/c8f00d4c-8d37-45ba-a5f0-7015308dfc60.jpg',
                sideUrl:
                  'version-test/cityScene/1407972021/848593df-1418-442b-9744-757ca96a4f91.png',
                alphaUrl: ''
              },
              {
                key: 350,
                topUrl:
                  'version-test/cityScene/1407972021/c8f00d4c-8d37-45ba-a5f0-7015308dfc60.jpg',
                sideUrl:
                  'version-test/cityScene/1407972021/4b1fdcb3-452f-41c0-a392-7832972bea20.png',
                alphaUrl: ''
              },
              {
                key: 5000,
                topUrl:
                  'version-test/cityScene/1407972021/c8f00d4c-8d37-45ba-a5f0-7015308dfc60.jpg',
                sideUrl:
                  'version-test/cityScene/1407972021/c1c2d221-a3bf-4ac8-9b15-18b6f4c3be74.png',
                alphaUrl: ''
              }
            ]
          }
        }
      },
      windowFill: {
        enable: true,
        lightIntensity: 5,
        field: '',
        windowColor: 'rgb(255, 255, 255)',
        fieldType: 'number',
        stops: [
          {
            key: 0,
            windowUrl: 'version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png'
          },
          {
            key: 200,
            windowUrl: 'version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png'
          },
          {
            key: 400,
            windowUrl: 'version-test/cityScene/1407967924/88827969-d048-47d4-81b9-c8365a9bf303.png'
          }
        ],
        uvScale: [1, 1],
        uvOffset: [0.5, 0],
        uvSize: [10, 10],
        uvScroll: [0, 0]
      },
      aoMap: {
        intensity: 1.5,
        enable: true,
        url: 'version-test/cityScene/1407967924/060c1590-f801-49db-8d39-dbed5ae93001.png'
      },
      waterStyle: {
        waterColor: 'rgb(53,53,53)',
        altitudeAddkey: '无',
        altitude: 2,
        waveDepth: 0.5,
        baseStrength: 0.01,
        reflectionNormal:
          'version-test/cityScene/1407970246/34b8655b-84bd-43cf-949e-2af41fbc2e86.jpg',
        waveDensity: 2,
        directionDeg: 180,
        reflectionMap: 'version-test/cityScene/1407970246/7b9b6bea-d826-4d0c-8d3b-0ebfde9be1a2.png',
        speed: 1,
        baseOpacity: 1
      }
    }
  },
  {
    type: 'motorway',
    rightSideOptions: {
      style: {
        fill: 'version-test/cityScene/1407967924/5ad20918-76f3-40fd-a733-1f9e5ceeda3f.png',
        bloom: true,
        color: 'rgb(196, 228, 198)',
        speed: -1,
        opacity: 1,
        repeatX: 1,
        repeatY: 0.5,
        altitude: 1,
        lineWidth: 5
      },
      maxZoom: 22,
      minZoom: 0,
      style_od: {
        bloom: false,
        color: '#ffffff',
        speed: 1,
        height: 5000,
        odFill: null,
        opacity: 1,
        repeatX: 1,
        repeatY: 1,
        altitude: 1,
        curveNum: 20,
        lineWidth: 500
      },
      renderType: '普通线',
      style_tube: {
        symbol: {
          uvScale: [1, 1],
          lineColor: '#ffffff',
          lineHeight: 10,
          linePatternGap: 0,
          metallicFactor: 0,
          linePatternFile: '',
          roughnessFactor: 0,
          linePatternAnimSpeed: 0
        },
        altitude: 1,
        dataConfig: {
          type: 'round-tube',
          metric: 'm',
          lineWidthKey: '',
          lineWidthVal: 10,
          radialSegments: 8
        }
      },
      style_rippleWall: {
        ftMaterialType: 'ripple',
        img: {
          fill: '',
          bloom: false,
          color: '#fff',
          speed: 0,
          repeatX: 100,
          direction: 1
        },
        height: 1000,
        ripple: {
          hiz: 0.15,
          num: 3,
          bloom: false,
          color: '#9999FF',
          speed: 10
        },
        opacity: 0.5,
        altitude: 1
      }
    }
  },
  {
    type: 'nationalroad',
    rightSideOptions: {
      style: {
        fill: 'version-test/cityScene/1407967924/4a239da5-aac7-4412-982b-ffcaa010cbed.png',
        bloom: true,
        color: 'rgb(231, 198, 235)',
        speed: 1,
        opacity: 1,
        repeatX: 1,
        repeatY: 1,
        altitude: 1,
        lineWidth: 5
      },
      maxZoom: 22,
      minZoom: 0,
      style_od: {
        bloom: false,
        color: '#ffffff',
        speed: 1,
        height: 5000,
        odFill: null,
        opacity: 1,
        repeatX: 1,
        repeatY: 1,
        altitude: 1,
        curveNum: 20,
        lineWidth: 500
      },
      renderType: '普通线',
      style_tube: {
        symbol: {
          uvScale: [1, 1],
          lineColor: '#ffffff',
          lineHeight: 10,
          linePatternGap: 0,
          metallicFactor: 0,
          linePatternFile: '',
          roughnessFactor: 0,
          linePatternAnimSpeed: 0
        },
        altitude: 1,
        dataConfig: {
          type: 'round-tube',
          metric: 'm',
          lineWidthKey: '',
          lineWidthVal: 10,
          radialSegments: 8
        }
      },
      style_rippleWall: {
        ftMaterialType: 'ripple',
        img: {
          fill: '',
          bloom: false,
          color: '#fff',
          speed: 0,
          repeatX: 100,
          direction: 1
        },
        height: 1000,
        ripple: {
          hiz: 0.15,
          num: 3,
          bloom: false,
          color: '#9999FF',
          speed: 10
        },
        opacity: 0.5,
        altitude: 1
      }
    }
  },
  {
    type: 'provincialroad',
    rightSideOptions: {
      style: {
        fill: 'version-test/cityScene/1407967871/3f2a1c14-428e-47f5-bd8a-a9edc50a102b.png',
        bloom: true,
        color: 'rgb(255, 252, 224)',
        speed: 2,
        opacity: 1,
        repeatX: 1,
        repeatY: 0.5,
        altitude: 1,
        lineWidth: 5
      },
      maxZoom: 22,
      minZoom: 0,
      style_od: {
        bloom: false,
        color: '#ffffff',
        speed: 1,
        height: 5000,
        odFill: null,
        opacity: 1,
        repeatX: 1,
        repeatY: 1,
        altitude: 1,
        curveNum: 20,
        lineWidth: 500
      },
      renderType: '普通线',
      style_tube: {
        symbol: {
          uvScale: [1, 1],
          lineColor: '#ffffff',
          lineHeight: 10,
          linePatternGap: 0,
          metallicFactor: 0,
          linePatternFile: '',
          roughnessFactor: 0,
          linePatternAnimSpeed: 0
        },
        altitude: 1,
        dataConfig: {
          type: 'round-tube',
          metric: 'm',
          lineWidthKey: '',
          lineWidthVal: 10,
          radialSegments: 8
        }
      },
      style_rippleWall: {
        ftMaterialType: 'ripple',
        img: {
          fill: '',
          bloom: false,
          color: '#fff',
          speed: 0,
          repeatX: 100,
          direction: 1
        },
        height: 1000,
        ripple: {
          hiz: 0.15,
          num: 3,
          bloom: false,
          color: '#9999FF',
          speed: 10
        },
        opacity: 0.5,
        altitude: 1
      }
    }
  },
  {
    type: 'sceneEnv',
    config: {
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
          intensity: 2.1,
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
        },
        {
          bias: 0.0001,
          show: true,
          type: 'directionalLight',
          angle: 60,
          color: 'rgb(31, 135, 232)',
          focus: 1,
          index: '9205d0310ab442549011a694e2140573',
          radius: 100,
          target: [0, 0, 0],
          mapSize: '2048,2048',
          rotateX: 90,
          rotateY: 45.2,
          distance: 30000,
          isHelper: false,
          position: [1000, 1000, 1000],
          skyColor: 'rgba(255,255,255,1)',
          tabsName: '灯光1',
          intensity: 1,
          groundColor: 'rgba(255,255,255,1)',
          isCastShadow: true,
          isFllowCamera: false
        }
      ],
      ambient: {
        HDR: 'version-test/cityScene/1407970382/77fafc66-8769-4955-ba45-a1b3c48b14cd.png'
      },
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
    }
  }
];
