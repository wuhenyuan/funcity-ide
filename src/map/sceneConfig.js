const { VITE_APP_MINIO_BASE_URL, VITE_APP_MINIO_DEFAULT_PREFIX } = getAllEnv();
const staticSourceUrl = `${VITE_APP_MINIO_BASE_URL + VITE_APP_MINIO_DEFAULT_PREFIX}assets/scene`;
const sceneConfig = {
  staticSourceUrl,
  themeConfig: [
    {
      // 相机配置以及相机控制器配置
      cameraConfig: {
        from: {
          position: [0.000736447538737302, 1275.992170427413, 0.0010420177741674635],
          target: [0, 0, 0]
        },
        to: {
          position: [0.000736447538737302, 1275.992170427413, 0.0010420177741674635],
          target: [0, 0, 0]
        },
        maxDistance: 220000,
        minDistance: 100,
        dollySpeed: 1,
        truckSpeed: 1,
        polarRotateSpeed: 0.1,
        azimuthRotateSpeed: 0.1,
        dampingFactor: 0.8,
        draggingDampingFactor: 0.25,
        near: 14,
        far: 50000
      },
      // 场景基础环境（渲染器，灯光，天空盒，雾化，后处理配置）
      environment: {
        renderer: {
          isAmientLight: true,
          intensity: 0.7,
          exposure: 1,
          shadowEnabled: true // 是否开启阴影
        },
        lights: [
          {
            type: 'amientLight',
            intensity: 0.7,
            color: 0xffffff,
            visible: true
          },
          {
            name: 'spotLight',
            type: 'spotLight',
            // color: 0xcae0ff,
            color: 0xffffff,
            intensity: 16,
            position: [-242, 911, 578],
            isCastShadow: true,
            distance: 3000,
            isHelper: false
          },
          {
            name: 'spotLight2',
            type: 'spotLight',
            color: 0xb4c8f7,
            intensity: 5,
            position: [1000, 911, -1400],
            isCastShadow: false,
            distance: 3000,
            isHelper: false
          },
          {
            name: 'spotLight3',
            type: 'spotLight',
            color: 0xffffff,
            intensity: 1,
            position: [200, 200, 100],
            isCastShadow: false,
            distance: 100,
            isHelper: false
          }
          // {
          //   name: 'spotLight1',
          //   type: 'spotLight',
          //   color: 0xffffff,
          //   intensity: 0.2,
          //   position: {
          //     x: 0,
          //     y: 200,
          //     z: 2000
          //   },
          //   distance: 3000000,
          //   isCastShadow: false,
          //   isHelper: true
          // }
        ],
        skybox: {
          isVisible: true,
          radius: 20000,
          texture: `${staticSourceUrl}/skyBox/lightsky.jpg`,
          isUpdate: true,
          rotation: [0, 1.96, 0],
          position: [0, 0, 0]
        },
        fog: {
          isOpen: true,
          // color: 0x010836,
          color: 0xc9dceb,
          near: 0,
          far: 5000
          // density: 0.00002
        },
        postProcessing: {
          enabled: true, // 是否开启后处理
          outlineEnabled: false, // 是否开启外轮廓高亮
          bloomRadius: 0, // 泛光半径
          bloomStrength: 1.13, // 泛光强度
          bloomThreshold: 0.69,
          dofEnabled: false, // 景深
          unrealBloomEnabled: true, // 是否开启泛光
          saoEnabled: false,
          fxaaEnabled: false, // 是否开启抗锯齿
          ssaoEnabled: false, // 环境光遮蔽
          ssrDistance: 100,
          ssrThickness: 0.1,
          ssrEnabled: false, // 是否开启环境反射
          gammaEnabled: false,
          smaaEnabled: true
        }
      },
      // 该主题需要加载的模型
      models: [
        // {
        //   key: '配楼',
        //   url: `/model/dierban/peilou.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: false,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: true,
        //   receiveShadow: false,
        //   transparent: false,
        //   position: [0, 0, 0],
        //   opacity: 1,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   uvMap: [],
        //   envmapUrl: [
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/11.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/12.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/posy1.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/negy1.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/13.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/14.png`
        //   ],
        //   meshs: []
        // },
        {
          key: '配楼地面',
          url: `/model/dierban/peiloudm.glb`,
          depthTestState: true,
          depthWrite: false,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: false,
          transparent: false,
          position: [1, 0, 0],
          opacity: 1.0,
          scale: [1, 1, 1],
          rotate: [0, 0, 0],
          uvMap: [],
          envmapUrl: [
            // `${'http://10.0.3.10/nanyuechengioc'}/envmap/11.png`,
            // `${'http://10.0.3.10/nanyuechengioc'}/envmap/12.png`,
            // `${'http://10.0.3.10/nanyuechengioc'}/envmap/posy1.png`,
            // `${'http://10.0.3.10/nanyuechengioc'}/envmap/negy1.png`,
            // `${'http://10.0.3.10/nanyuechengioc'}/envmap/13.png`,
            // `${'http://10.0.3.10/nanyuechengioc'}/envmap/14.png`
          ],
          meshs: []
        },
        // {
        //   key: '展楼',
        //   url: `/model/dierban/zhuti.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: false,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: true,
        //   receiveShadow: true,
        //   transparent: false,
        //   position: [0, 0, 0],
        //   opacity: 1.0,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   uvMap: [],
        //   envmapUrl: [
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/11.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/12.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/posy1.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/negy1.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/13.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/14.png`
        //   ],
        //   meshs: []
        // },
        // {
        //   key: '展楼玻璃',
        //   url: `/model/dierban/zhutiboli.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: false,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: true,
        //   receiveShadow: false,
        //   transparent: true,
        //   position: [0, 0, 0],
        //   opacity: 1.0,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   uvMap: [],
        //   envmapUrl: [
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/11.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/12.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/posy1.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/negy1.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/13.png`,
        //     `${'http://10.0.3.10/nanyuechengioc'}/envmap/14.png`
        //   ],
        //   meshs: []
        // },
        // {
        //   key: '测试树',
        //   url: `/model/dierban/shu.glb`,
        //   depthTestState: true,
        //   depthWrite: false,
        //   isBloom: true,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: true,
        //   receiveShadow: true,
        //   transparent: true,
        //   position: [0, 0, 0],
        //   opacity: 1.0,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   uvMap: [],
        //   envmapUrl: [],
        //   meshs: []
        // },
        // {
        //   key: '路灯',
        //   url: `/model/ludeng.glb`,
        //   depthTestState: false,
        //   depthWrite: true,
        //   isBloom: true,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: true,
        //   receiveShadow: true,
        //   transparent: false,
        //   position: [0, 0, 0],
        //   opacity: 1.0,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   uvMap: [],
        //   envmapUrl: [],
        //   meshs: []
        // },
        {
          key: '主楼地面',
          url: `/model/dierban/zhutidimian.glb`,
          depthTestState: false,
          depthWrite: true,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: true,
          transparent: false,
          position: [0, 0, 0],
          opacity: 1.0,
          scale: [1, 1, 1],
          rotate: [0, 0, 0],
          uvMap: [],
          envmapUrl: [],
          meshs: []
        }

        // {
        //   key: 'ground',
        //   url: `/model/ground.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: false,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: false,
        //   receiveShadow: false,
        //   transparent: false,
        //   position: [0, 0, 0],
        //   opacity: 1.0,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   envmapUrl: []
        // },
        // {
        //   key: 'building',
        //   url: `/model/SM_ft_fg.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: true,
        //   bloomList: ['group2', 'group3', 'group4', 'group5', 'group6'], // 泛光模型列表
        //   castShadow: false,
        //   receiveShadow: false,
        //   transparent: true,
        //   position: [0, 0, 0],
        //   opacity: 0.8,
        //   scale: [1, 1, 1],
        //   rotate: [0, 0, 0],
        //   envmapUrl: []
        // },
        // {
        //   key: 'bus1',
        //   url: `/model/daba.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: false,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: false,
        //   receiveShadow: false,
        //   transparent: true,
        //   position: [298.53817454539956, -14.99999888241291, 716.458940181886],
        //   opacity: 0.3,
        //   scale: [0.1, 0.1, 0.06],
        //   rotate: [0, Math.PI / 2, 0],
        //   envmapUrl: []
        // },
        // {
        //   key: 'bus2',
        //   url: `/model/daba.glb`,
        //   depthTestState: true,
        //   depthWrite: true,
        //   isBloom: false,
        //   bloomList: [], // 泛光模型列表
        //   castShadow: false,
        //   receiveShadow: false,
        //   transparent: true,
        //   position: [-326.592271950951, -14.99999888241291, 306.15002083517896],
        //   opacity: 0.3,
        //   scale: [0.1, 0.1, 0.06],
        //   rotate: [0, Math.PI / 4, 0],
        //   envmapUrl: []
        // }
      ],
      // 精灵图，镜面等，持续扩展中
      effects: []
    },
    {
      // 相机配置
      cameraConfig: {
        from: {
          position: [99978.92713414661, 102529.57404747904, 102476.0092776379],
          target: [99958.06895014048, 100564.75485150369, 99887.26372381907]
        },
        to: {
          position: [99978.92713414661, 102529.57404747904, 102476.0092776379],
          target: [99958.06895014048, 100564.75485150369, 99887.26372381907]
        },
        maxDistance: 1000, // 相机最远距离
        dollySpeed: 0.2, // 滚轮速度
        truckSpeed: 0.6, // 拖动速度
        polarRotateSpeed: 0.1, // 极转速度
        azimuthRotateSpeed: 0.1, // 方位角旋转速度
        dampingFactor: 0.8, // 阻力系数
        draggingDampingFactor: 0.25, // 拖动阻尼系数
        near: 1,
        far: 50000
      },
      // 场景基础环境（渲染器，灯光，天空盒，雾化，后处理配置）
      environment: {
        renderer: {
          isAmientLight: false,
          intensity: 1.5,
          exposure: 0.7,
          shadowEnabled: true // 是否开启阴影
        },
        // 灯光
        lights: [
          {
            type: 'amientLight',
            intensity: 0.68,
            color: 0xffffff,
            visible: false
          },
          {
            name: 'spotLight1',
            type: 'pointLight',
            color: 0xffffff,
            // intensity: 4.36,
            intensity: 2,
            position: [98064.73, 99000, 104000],
            isCastShadow: true,
            distance: 10000,
            isHelper: false
          },
          {
            name: 'spotLight2',
            type: 'pointLight',
            // color: 0xd9edff,
            color: 0xffffff,
            // intensity: 6.75,
            intensity: 2.5,
            position: [98999.47, 103000, 98805.66],
            isCastShadow: false,
            distance: 10000,
            isHelper: false
          }
        ],
        // 天空盒子
        skybox: {
          isVisible: true,
          radius: 5000,
          texture: `${'http://10.0.3.10/nanyuechengioc'}/image/night6.jpg`,
          isUpdate: true,
          startPolarAngle: 0,
          polarAngle: Math.PI,
          color: '#ffffff',
          rotation: [0, 2.266, 0],
          position: [100000, 98000, 100000]
        },
        // 雾化
        fog: {
          isOpen: false,
          color: 0x0b1550,
          near: 1,
          far: 10000
        },
        // 后处理（泛光，抗锯齿，gamma校正等）
        postProcessing: {
          enabled: false, // 是否开启后处理
          outlineEnabled: false, // 是否开启外轮廓高亮
          bloomRadius: 0, // 泛光半径
          bloomStrength: 5, // 泛光强度
          bloomThreshold: 0.1,
          dofEnabled: false, // 景深
          unrealBloomEnabled: false, // 是否开启泛光
          saoEnabled: false,
          fxaaEnabled: false, // 是否开启抗锯齿
          ssaoEnabled: false, // 环境光遮蔽
          ssrDistance: 0,
          ssrThickness: 0,
          ssrEnabled: false, // 是否开启环境反射
          gammaEnabled: false,
          smaaEnabled: false
        }
      },
      // 该主题需要加载的模型
      models: [
        {
          key: 'floor_12',
          url: `/model/shinei_04.glb`,
          depthTestState: true,
          depthWrite: true,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: false,
          transparent: true,
          uvMap: [],
          alphaTest: 0.2,
          position: [100000, 100000, 100000],
          opacity: 1.0,
          scale: [10, 10, 10],
          // scale: [1, 1, 1],
          rotate: [0, 0, 0],
          envmapUrl: [],
          envMapIntensity: 1.5
        },
        {
          key: 'floor_03',
          url: `/model/shinei_03.glb`,
          depthTestState: true,
          depthWrite: true,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: false,
          transparent: true,
          uvMap: [],
          alphaTest: 0.2,
          position: [100000, 100000, 100000],
          opacity: 1.0,
          scale: [10, 10, 10],
          rotate: [0, 0, 0],
          envmapUrl: []
        },
        {
          key: 'floor_02',
          url: `/model/shinei_02.glb`,
          depthTestState: true,
          depthWrite: true,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: false,
          transparent: true,
          uvMap: [],
          alphaTest: 0.2,
          position: [100000, 100000, 100000],
          opacity: 1.0,
          scale: [10, 10, 10],
          rotate: [0, 0, 0],
          envmapUrl: []
        },
        {
          key: 'floor_01',
          url: `/model/shinei_01.glb`,
          depthTestState: true,
          depthWrite: true,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: false,
          transparent: true,
          uvMap: [],
          alphaTest: 0.2,
          position: [100000, 100000, 100000],
          opacity: 1.0,
          scale: [10, 10, 10],
          rotate: [0, 0, 0],
          envmapUrl: []
        },
        {
          key: 'insideFrame',
          url: `/model/xiankuang.glb`,
          depthTestState: true,
          depthWrite: true,
          isBloom: false,
          bloomList: [], // 泛光模型列表
          castShadow: true,
          receiveShadow: false,
          transparent: true,
          uvMap: [],
          alphaTest: 0.2,
          position: [100000, 100013, 100000],
          opacity: 1.0,
          scale: [10, 10, 10],
          rotate: [0, 0, 0],
          envmapUrl: []
        }
      ],
      effects: []
    }
  ],
  reloadModel: true
};

const config = {
  cameraview: {
    floor: [
      99988.54157404488, 100805.07036558657, 100615.02112785462, 99985.51696598687,
      100124.70781113864, 100012.809609375
      // 99989.3160185269, 100979.2757554921, 100769.2161106568, 99985.51696598687, 100124.70781113864,
      // 100012.809609375
    ]
  }
};
export { sceneConfig, config };
