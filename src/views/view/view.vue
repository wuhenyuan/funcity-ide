<!--
 * @Author: Su
 * @Date: 2023-12-06 15:03:11
 * @LastEditTime: 2024-05-29 11:49:20
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\views\view\index.vue
-->
<template>
  <div id="cityView" ref="cityView" class="cityView">
    <canvas id="maptalkcanvas" ref="maptalkcanvas" class="maptalks-canvas"></canvas>
  </div>
  <div v-if="state.mapCenter" class="mapInfo flex flex-center">
    <div class="lot">经度：{{ state.mapCenter.center[0] }}</div>
    <div class="lat">纬度：{{ state.mapCenter.center[1] }}</div>
    <div class="pitch">俯仰角：{{ state.mapCenter.pitch.toFixed(2) }}</div>
    <div class="bearing">指北针角度：{{ round(state.mapCenter.bearing, 2) }}</div>
  </div>
  <div class="state-select">
    <div
      :class="`active-state ${state.showList ? 'active' : ''}`"
      @click="state.showList = !state.showList"
    >
      {{ state.activeStateName }}
    </div>
    <div v-if="state.showList" class="state-list">
      <div
        v-for="item in state.stateList"
        :key="item.id"
        :class="`list-item ${item.label === state.activeStateName ? 'active' : ''}`"
        @click="handleChange(item)"
      >
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FrontopCloud',
  props: {
    option: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      loadingProcess: 0,
      cityMap: null,
      state: {
        showList: false,
        loadingProcess: 0,
        targetMap: null,
        mapCenter: null,
        stateList: [],
        activeState: '',
        activeStateName: '',
        // 是否分享
        isShare: false,
        id: null
      }
    };
  },
  mounted() {
    window.loading.showLoading({ progress: 1 });
    this.$nextTick(() => {
      // 获取场景配置
      this.initData(this.option.scenes || this.option);
    });
  },
  methods: {
    /**
     * 四舍五入函数
     * @param {number} number - 需要四舍五入的数字
     * @param {number} [precision=0] - 小数位数，默认是0
     * @returns {number} - 四舍五入后的数字
     */
    round(value, precision = 0) {
      const factor = 10 ** precision;
      return Math.round(value * factor) / factor;
    },
    getDataForParse(data) {
      return data.map((item) => {
        // 处理老旧数据
        const { extent, options } = item.maptalksMap;
        const curoptions = options ? JSON.parse(options) : {};
        if (!item.environment.ambient) {
          // eslint-disable-next-line no-param-reassign
          item.environment.ambient = {
            HDR: curoptions.ambient.HDR
          };
          // eslint-disable-next-line no-param-reassign
          item.environment.skyBox = curoptions.skyBox;
        }
        const parseJSON = (prop) =>
          item.environment[prop] ? JSON.parse(item.environment[prop]) : {};
        const parseArrayJSON = (prop) =>
          item.environment[prop] ? JSON.parse(item.environment[prop]) : [];

        const { layers } = item;

        return {
          ...item,
          layers,
          environment: {
            ambient: parseJSON('ambient'),
            camera: parseJSON('camera'),
            fog: parseJSON('fog'),
            lights: parseArrayJSON('lights'),
            postProcessing: parseJSON('postProcessing'),
            renderer: parseJSON('renderer'),
            skyBox: parseJSON('skyBox'),
            skyCloud: parseJSON('skyCloud'),
            skyType: parseJSON('skyType'),
            spaceEffect: parseArrayJSON('spaceEffect')
          },
          maptalksMap: {
            extent: extent ? JSON.parse(extent) : {},
            options: options ? JSON.parse(options) : {}
          }
        };
      });
    },
    setInitCity(configData) {
      const { ftcity } = window;
      const maptalkcanvas = document.getElementById('cityView');
      maptalkcanvas.width = window.screen.width;
      maptalkcanvas.height = window.document.body.clientHeight;
      this.cityMap = new ftcity.Funcity(maptalkcanvas, configData, './assets/', [], {
        onloadprocess: (num) => {
          if (this.state.loadingProcess !== num) {
            this.state.loadingProcess = num;
            // eslint-disable-next-line no-restricted-globals
            if (num === 1) {
              window.loading.hideLoading();
              return;
            }
            window.loading.showLoading({ progress: this.round(num * 100) });
            this.state.mapCenter = this.cityMap.map.getView();
            this.state.targetMap = this.cityMap.map;
            // 实时更新经纬度以及指北针角度
            maptalkcanvas.addEventListener('mousemove', () => {
              this.state.mapCenter = this.cityMap.map.getView();
            });
          }
        }
      });

      // window.maptalksmap = map;
      maptalkcanvas.addEventListener('resize', () => {
        this.funcityMap.resizeMap();
      });
      // const map = new funcityTools.MapInit(maptalkcanvas, configData[0], VITE_APP_MINIO_BASE_URL);
    },
    initData(statelist) {
      //   const statelist = res.data.result || res.data;

      const showstate = statelist.filter((st) => {
        return st.name !== '默认状态';
      });
      if (statelist[0].environment) {
        // 获取场景配置
        const resultArr = this.getDataForParse(showstate.length > 0 ? showstate : statelist);
        this.setInitCity(resultArr);
        this.state.stateList = resultArr.map((item) => {
          return {
            id: item.tableId,
            label: item.name,
            value: item.tableId
          };
        });
        this.state.activeState = this.state.stateList[0].value;
        this.state.activeStateName = this.state.stateList[0].label;
      } else {
        window.loading.hideLoading();
      }
    },
    // 切换状态
    handleChange(res) {
      if (res.value === this.state.activeState) return;
      this.state.activeState = res.value;
      this.state.activeStateName = res.label;
      this.state.showList = false;
      if (this.cityMap) {
        this.cityMap.switchSceneById(this.state.activeState);
      }
    }
  }
};
</script>

<style>
.cityView {
  width: 100vw;
  height: 100vh;
}

.maptalks-canvas {
  width: 100%;
  height: 100%;
}

.mapInfo {
  position: fixed;
  bottom: 0;
  padding: 5px 10px;
  color: #fbfbfb;
  font-size: 12px;
  overflow: visible;
  left: 50%;
  transform: translateX(-50%);
  background: #101314;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
}

.mapInfo div {
  padding-right: 20px;
}

.state-select {
  width: 200px !important;
  position: fixed;
  right: 10px;
  bottom: 10px;
  z-index: 1;
}

.state-select .active-state {
  height: 34px;
  line-height: 34px;
  padding: 0 10px;
  padding-right: 30px;
  box-sizing: border-box;
  background-color: #0f1014 !important;
  color: #859094 !important;
  border: 1px solid #393b4a !important;
  border-radius: 4px !important;
  cursor: pointer;
  font-size: 14px;
  text-align: left;
}

.state-select .active-state:hover {
  border-color: #642cff !important;
}

.state-select .active-state::after {
  content: '';
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid #393b4a;
  border-bottom: none;
}

.state-select .active-state.active::after {
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-bottom: 5px solid #393b4a;
  border-top: none;
  top: 40%;
  transform: translateY(0);
}

.state-select .state-list {
  width: 100%;
  position: absolute;
  bottom: 36px;
  background-color: #0f1014 !important;
  color: #859094 !important;
  border: 1px solid #393b4a !important;
  border-radius: 4px !important;
  box-sizing: border-box;
  padding: 2px 0;
  cursor: pointer;
}

.state-select .state-list .list-item {
  height: 30px;
  line-height: 30px;
  text-align: left;
  padding: 0 14px;
  box-shadow: border-box;
}

.state-select .state-list .list-item.active {
  background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
  color: var(--ft-color-white);
}

.state-select .state-list .list-item:hover {
  opacity: 0.8;
}
</style>
