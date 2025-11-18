/*
 * @Author: hebaodan 2936408361@qq.com
 * @Date: 2025-11-03 16:25:56
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-11-18 16:13:22
 * @FilePath: \funcity-ide\src\v3\defaultConfig.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default {
  environment: {
    ambient: { HDR: '' },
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
  layers: [
    {
      name: '我的数据',
      dataType: 'custom',
      enable: true,
      layers: [
        {
          fileName: '热力点.geojson_',
          rightSideOptions: {
            altitude: 5,
            maxZoom: 22,
            modelStyle: {
              isAnimationPlay: true,
              isAnimationLoop: true,
              size: 100,
              shadow: true,
              bloom: false,
              rotation: [0, 0, 0],
              translation: [0, 0, 0],
              scale: [1, 1, 1],
              url: ''
            },
            minZoom: 0,
            markerFillOpacity: 1,
            normalStyle: {
              collision: false,
              markerTextOffsetX: 0,
              markerFile:
                'version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png',
              markerTextOffsetY: 0,
              markerHeight: 40,
              fitView: false,
              markerTextKey: null,
              markerWidth: 40,
              markerOffsetY: 0,
              markerText: {
                fontFamily: 'Microsoft YaHei',
                globalAlpha: 1,
                fontSize: '14px',
                fontStyle: 'normal',
                fontColor: '#fff',
                fontWeight: 500
              },
              markerOffsetX: 0
            },
            colHeatmapStyle: {
              colHeight: 1,
              valuefield: '',
              gridSize: 50,
              blur: 30,
              radius: 15,
              opacity: 1,
              colors: {
                0.1: '#85fff9',
                0.3: '#beff85',
                0.5: '#f0e47f',
                0.7: '#ffa53d',
                0.9: '#ff0000'
              }
            },
            sparkStyle: {
              heightFloat: 0,
              minR: 0.5,
              color: '#70ddff',
              size: 90,
              bloom: true,
              isRdHFloat: false,
              blur: 0.47,
              isRdSFloat: true,
              sizeAttenuation: true,
              HCycle: 1.5,
              opacity: 1,
              cycle: 1.5
            },
            ftMarkerType: 0,
            heatmap3DStyle: {
              size: 5,
              gridScale: 10,
              countProperty: '',
              wireframe: false,
              opacity: 0.5,
              colors: {
                1: 'rgb(255,0,0)',
                0.25: 'rgb(0,1,200)',
                0.55: 'rgb(0,255,0)',
                0.85: 'yellow'
              },
              height: 1
            },
            style: {
              0: {
                // 矢量
                // 图形
                markerLineColor: [0.2, 0.29, 0.39, 1],
                markerLineWidth: 1,
                markerBloom: false,
                markerHeight: 20,
                fitView: false,
                markerFill: [0.53, 0.77, 0.94, 1],
                markerWidth: 20,
                bringToTop: false,
                markerType: 'ellipse'
              },
              1: {
                // 图片
                // 填充
                markerFile: '',
                markerBloom: false,
                markerHeight: 20,
                fitView: false,
                markerWidth: 20,
                markerFill: [0.53, 0.77, 0.94, 1],
                bringToTop: false
              }
            },
            heatmapStyle: {
              valuefield: '',
              gridSize: 50,
              blur: 30,
              gridPattern: false,
              radius: 15,
              opacity: 1,
              colors: {
                0.1: '#85fff9',
                0.3: '#beff85',
                0.5: '#f0e47f',
                0.7: '#ffa53d',
                0.9: '#ff0000'
              }
            },
            renderType: '海量点',
            clusterStyle: {
              maxClusterZoom: 18,
              baseMarkerWidth: 40,
              markerFile:
                'version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png',
              textSize: 12,
              markerHeight: 40,
              textFill: '#fff',
              markerWidth: 40,
              textDx: 0,
              textWeight: 500,
              textDy: 0,
              baseMarkerFile:
                'version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png',
              baseMarkerHeight: 40
            }
          },
          enable: true,
          layerType: 'geojsonLayer',
          name: '热力点.geojson_',
          dropList: [''],
          id: 2234146,
          subType: 'point',
          fileType: 'geojson',
          url: ''
          // url: 'version-test/cityScene/1407971997/24d0bc64-fe5a-40b7-952d-a545c0c2090e.geojson'
        },
        {
          fileName: 'work12_B.geojson_',
          rightSideOptions: {
            style_rippleWall: {
              ftMaterialType: 'ripple',
              altitude: 1,
              img: {
                color: '#fff',
                repeatX: 100,
                bloom: false,
                fill: 'version-test/82b8fc98-af22-4b0c-a1d6-22b3b7d0b002.jpg',
                speed: 0,
                direction: 1
              },
              ripple: {
                color: '#9999FF',
                bloom: false,
                num: 3,
                hiz: 0.15,
                speed: 1
              },
              opacity: 0.5,
              height: 1000
            },
            maxZoom: 22,
            style_od: {
              altitude: 1,
              random: false,
              curveNum: 20,
              color: '#fff',
              odFill: null,
              repeatX: 1,
              bloom: false,
              repeatY: 1,
              opacity: 1,
              lineWidth: 1,
              speed: 1,
              height: 10
            },
            style_tube: {
              altitude: 1,
              symbol: {
                metallicFactor: 0,
                roughnessFactor: 0,
                linePatternFile: '',
                linePatternGap: 0,
                lineColor: '#ffffff',
                lineHeight: 10,
                uvScale: [1, 1],
                linePatternAnimSpeed: 0
              },
              dataConfig: {
                lineWidthKey: '',
                metric: 'm',
                lineWidthVal: 100,
                radialSegments: 8,
                type: 'round-tube'
              }
            },
            minZoom: 0,
            style: {
              altitude: 1,
              color: '#fff',
              repeatX: 1,
              bloom: false,
              repeatY: 1,
              opacity: 1,
              fill: 'version-test/a3df1e6b-28cd-4cc8-bac1-70642d88fc77.png',
              lineWidth: 5,
              speed: 1
            },
            renderType: '普通线'
          },
          enable: true,
          dataType: 'line',
          name: 'work12_B.geojson_',
          dropList: [''],
          id: 2234885,
          layerType: 'geojsonLayer',
          subType: 'line',
          type: 'geojson',
          url: 'version-test/cityScene/1407972039/bbc1f5cf-30b1-4c08-b6ef-466db7325c2d.geojson',
          // url: 'version-test/cityScene/1407972024/175ee555-0c7d-48bc-8dac-599a6434fd7e.geojson',
          fileType: 'geojson'
        }
        // {
        //   id: 2229686,
        //   layerType: 'earthLayer',
        //   subType: 'plane',
        //   name: '真实地球',
        //   enable: true,
        //   rightSideOptions: {
        //     canvasFilter:
        //       'sepia(0%) brightness(100%) invert(0%) saturate(151%) hue-rotate(0deg) contrast(84%)',
        //     sourceUrl:
        //       'http://10.0.3.243:60034/version-test/48422569-0d08-4824-a263-7a6affb8b9b8.jpg',
        //     dataType: 'pic',
        //     showText: true,
        //     isaddNormal: true,
        //     texturl:
        //       'https://t0.tianditu.gov.cn/img_c/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729'
        //   }
        // },
        // {
        //   id: 2229688,
        //   layerType: 'earthLayer',
        //   subType: 'cloud',
        //   name: '云层',
        //   enable: true,
        //   rightSideOptions: {
        //     cloudUrl: '/src/assets/texture/skycloud1k.png',
        //     radius: 180500,
        //     opacity: 0.3,
        //     speed: 1,
        //     direction: 0
        //   }
        // }
      ]
    },
    {
      name: 'fun地球',
      dataType: 'base',
      enable: true,
      layers: [
        {
          id: 2229690,
          subType: 'wmts',
          enable: true,
          name: '底图',
          layerType: 'TileLayer',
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
          id: 2229691,
          subType: 'wmts',
          enable: true,
          name: '底图标注',
          layerType: 'TileLayer',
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
        }
      ]
    },
    {
      name: 'fun城市',
      dataType: 'system',
      areaCode: '440100',
      enable: true,
      styleType: '1',
      layers: [
        {
          id: 2231973,
          enable: true,
          name: '天河区',
          sortNo: 2231973,
          layers: [
            {
              createdBy: 'caoyang',
              createdTime: '2025-10-20 11:15:10',
              updatedBy: 'caoyang',
              updatedTime: '2025-10-20 11:15:11',
              id: 2231974,
              userId: 88,
              parentId: 2231973,
              name: '建筑',
              featureType: 'building',
              moduleId: '1407971921',
              activeStatus: false,
              layerType: 'geojsonLayer',
              subType: 'polygon',
              styleType: '1',
              parentAreaCode: '440100',
              areaCode: '440106',
              areaName: '天河区',
              area: '31453',
              url: 'city-data/guangdong/440106/building.ftg',
              enable: true,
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
                      stops: [{ key: 0, color: 'rgb(233,133,233)' }]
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
                    opacity: 1,
                    colorRule: {
                      field: null,
                      fieldType: 'number',
                      stops: [{ key: 0, color: 'rgb(233,133,233)' }]
                    },
                    textureRule: {
                      field: 'height',
                      fieldType: 'number',
                      uvMode: 'stretch',
                      lightAdd: false,
                      colorAdd: false,
                      uvHeight: 20,
                      uvOffset: [0, 0],
                      stops: [
                        {
                          key: 0,
                          topUrl: '',
                          sideUrl:
                            'version-test/cityScene/1407967924/bd61b1bd-2059-46e3-aa52-0863a73e7509.png',
                          alphaUrl: ''
                        },
                        {
                          key: 20,
                          sideUrl:
                            'version-test/cityScene/1407967924/a7f025b2-f256-423f-b07a-c564fd7ec1a3.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/d8960899-593c-422c-9a40-bd3e0d28b532.jpg',
                          alphaUrl: ''
                        },
                        {
                          key: 40,
                          sideUrl:
                            'version-test/cityScene/1407967924/bdaa766a-df7b-451c-ba5e-c87d9076be43.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/480ca93b-3b76-4d5b-9e53-6970a5e60f62.jpg',
                          alphaUrl: ''
                        },
                        {
                          key: 50,
                          sideUrl:
                            'version-test/cityScene/1407967924/62547ffa-d544-4be9-bce4-e4d05c6175cd.png',
                          topUrl:
                            'version-test/cityScene/1407967924/23b8b68f-4093-4e48-b3e8-029d6910b496.jpg',
                          alphaUrl: ''
                        },
                        {
                          key: 80,
                          sideUrl:
                            'version-test/cityScene/1407967924/1afc0d82-d819-4b52-845f-0af17127fa89.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/b90eabf3-c844-476d-9d2f-db4cb26d64ea.jpg',
                          alphaUrl: ''
                        },
                        {
                          key: 100,
                          sideUrl:
                            'version-test/cityScene/1407967924/7ff9a7db-67c9-4ff9-848a-1448973332d1.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/4c13b730-555c-45f2-8be1-aa81d10ead02.jpg',
                          alphaUrl: ''
                        },
                        {
                          key: 150,
                          sideUrl:
                            'version-test/cityScene/1407967924/24869356-c9a3-474c-8fdb-f4f738f4f020.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/44517544-edcb-42cc-9eac-8daea55e83b7.jpg',
                          alphaUrl: ''
                        },
                        {
                          key: 200,
                          sideUrl:
                            'version-test/cityScene/1407967924/9bd9a911-56ad-4a1c-9a45-d829731983cd.png',
                          topUrl:
                            'version-test/cityScene/1407967924/23648321-f319-4d9a-a5b4-0f845b158d8c.jpg',
                          alphaUrl:
                            'version-test/cityScene/1407967924/ae8fcef0-d0a5-4143-a785-4c4a3d840fa2.png'
                        },
                        {
                          key: 210,
                          sideUrl:
                            'version-test/cityScene/1407967924/d0f9bff0-466a-4108-bb77-469f7b067828.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/d7000027-4288-41ff-a5c4-37bda0eeb5ff.jpg',
                          alphaUrl:
                            'version-test/cityScene/1407967924/5eb96422-6dd7-40d1-b929-fbb1943b05b5.jpg'
                        },
                        {
                          key: 250,
                          sideUrl:
                            'version-test/cityScene/1407967924/3aed76d2-8c1c-4d01-a72e-bb47d3f4c06e.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/51e6b32f-fbd1-41a7-9ca6-3835974a7c05.jpg',
                          alphaUrl:
                            'version-test/cityScene/1407967924/b5b6626a-f190-4e33-b641-466f607bb638.jpg'
                        },
                        {
                          key: 300,
                          sideUrl:
                            'version-test/cityScene/1407967924/c6671b2d-0734-48ea-b1b6-a2a91c034ed8.jpg',
                          topUrl:
                            'version-test/cityScene/1407967924/f1e35bba-603e-423e-8489-29da56a530b8.jpg',
                          alphaUrl:
                            'version-test/cityScene/1407967924/016afacb-b0b3-4501-ad53-2ea156e66eec.jpg'
                        },
                        {
                          key: 500,
                          sideUrl:
                            'version-test/cityScene/1407967924/183f64fb-b0fa-49ea-9a73-bce98544cc8e.png',
                          topUrl:
                            'version-test/cityScene/1407967924/be61b604-a950-4f1c-9ecf-e8ef5398377e.jpg',
                          alphaUrl:
                            'version-test/cityScene/1407967924/bfe7d041-c6a1-477e-86d8-7ec4038c7d4a.png'
                        }
                      ]
                    }
                  }
                },
                windowFill: {
                  enable: true,
                  lightIntensity: 5,
                  field: '',
                  //   "UVType": "环绕",
                  windowColor: 'rgb(255, 255, 255)',
                  fieldType: 'number',
                  stops: [
                    {
                      key: 0,
                      windowUrl:
                        'version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png'
                    },
                    {
                      key: 200,
                      windowUrl:
                        'version-test/cityScene/1407967924/1920e984-12b3-4b13-ab86-a2998244bebc.png'
                    },
                    {
                      key: 400,
                      windowUrl:
                        'version-test/cityScene/1407967924/88827969-d048-47d4-81b9-c8365a9bf303.png'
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
                  reflectionMap:
                    'version-test/cityScene/1407970246/7b9b6bea-d826-4d0c-8d3b-0ebfde9be1a2.png',
                  speed: 1,
                  baseOpacity: 1
                }
              }
            }
          ],
          purchase: true
        }
      ],
      notPurchaseCityArea: [],
      notPurchaseTotalPrice: 0
    }
  ],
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
  }
};
