<template>
  <div class="range-select-container">
    <div class="range-header flex flex-center">
      <span class="range-header-title" @click="handleDrop">fun城市</span>
      <span
        :class="`iconfont  ${!state.dropVisible ? 'iconfont-youjiantou' : 'iconfont-zuojiantou'}`"
      ></span>
      <!-- <div class="range-select flex flex-center" v-else>
        <div class="range-choose-container active">选择区域</div>
        <div class="custom-shape flex">
          <div class="custom-shape-text">自定义区域:</div>
          <el-tooltip
            v-for="item in state.shape"
            :key="item"
            class="item"
            effect="dark"
            placement="bottom"
            :content="item.contnet"
          >
            <span :class="`item-iconfont iconfont ${item.icon}`"></span>
          </el-tooltip>
        </div>
      </div> -->
    </div>
    <!-- 下拉 -->
    <div class="range-drop-down vivify pullDown" v-if="state.dropVisible">
      <ft-input :prefix="state.prefixIcon" placeholde="搜索区域" />
      <!-- 热门城市 -->
      <div class="hotCities flex flex-wrap">
        <div class="cityItem" v-for="item in hotCity" :key="item">
          <span class="cityItem-label" @click.stop="handleHotCity(item, $event)">
            {{ item.label }}
          </span>
          <div class="city-counties flex flex-wrap" v-if="state.activeHotCity === item.label">
            <div class="angle"></div>
            <div
              class="counties-item"
              @click="handleHotCounties(subItem)"
              v-for="subItem in item.counties"
              :key="subItem"
            >
              {{ subItem }}
            </div>
          </div>
        </div>
        <div class="cityItem free">
          <span class="cityItem-label">样例</span>
        </div>
      </div>
      <!-- tabs -->
      <el-tabs>
        <el-tab-pane label="按省份"></el-tab-pane>
        <el-tab-pane label="按城市"></el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { hotCity, getAlphabetArray } from '@/option/cityConfig';

const state = reactive({
  prefixIcon: `<i class="iconfont iconfont-sousuo"></i>`,
  dropVisible: false,
  alphabetArray: getAlphabetArray(),
  activeHotCity: '',
  countiesStyleLeft: 0,
  shape: [
    { content: '多边形', label: '多边形', icon: 'iconfont-24gl-square' },
    { content: '矩形', label: '矩形', icon: 'iconfont-huajuxing_0' },
    { content: '圆形', label: '圆形', icon: 'iconfont-tuozhanxiaoshouqudao' },
    { content: '上传区域文件', label: '上传区域文件', icon: 'iconfont-dingduanduiqi' }
  ]
});

const handleDrop = () => {
  state.dropVisible = !state.dropVisible;
};
const handleHotCity = (params, event) => {
  const { offsetLeft, offsetWidth } = event.target;
  state.countiesStyleLeft = `${offsetLeft + offsetWidth / 2 - 5}px`;
  state.activeHotCity = params.label === state.activeHotCity ? '' : params.label;
};
</script>

<style lang="scss" scoped>
.range-select-container {
  position: fixed;
  left: 350px;
  top: 80px;
  color: var(--white-color);
  max-width: 360px;
  & > * {
    user-select: none;
  }
  .range-header {
    height: 40px;
    line-height: 40px;
    background-color: var(--panel-bg-color);
    border-left: 4px solid var(--system-color);
    box-shadow: 0 0 8px 0 rgb(11 11 11 / 50%);
    border-radius: 4px;
    flex-shrink: 0;
    padding: 0 12px 0 14px;
    box-sizing: border-box;
    &-title {
      cursor: pointer;
    }
    .range-select {
      flex-shrink: 0;
      height: 34px;
      color: #fff;
      font-size: 16px;
      text-decoration: none;
      .range-choose-container {
        border-radius: 4px;
        padding: 0px 8px;
        height: 26px;
        line-height: 26px;
        text-align: center;
        font-style: 14px;
        margin-left: 7px;
        background: var(--system-color);
      }
      .custom-shape {
        margin-left: 8px;
        height: 26px;
        line-height: 26px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 4px;
        padding: 0 4px;
        box-sizing: border-box;
        letter-spacing: 0.5px;
        .item-iconfont {
          padding-left: 4px;
        }
      }
    }
  }
  .range-drop-down {
    width: 360px;
    height: fit-content;
    padding: 12px 14px;
    position: absolute;
    top: 44px;
    background-color: var(--panel-bg-color);
    box-shadow: 0 0 8px 0 rgb(11 11 11 / 50%);
    border-radius: 4px;
    border: none;
    box-sizing: border-box;
    .hotCities {
      position: relative;
      margin: 20px 0;
      .cityItem {
        padding: 5px 10px 0 0;
        height: 22px;
        font-size: 12px;
        font-weight: 400;
        color: hsla(0, 0%, 100%, 0.7);
        font-family: PingFangSC-Regular, PingFang SC, sans-serif;
        cursor: pointer;
        // position: relative;
        .cityItem-label {
          position: relative;
        }
        &.free {
          color: var(--system-color);
        }
        .city-counties {
          position: absolute;
          width: 100%;
          background-color: var(--item-bg-color);
          border-radius: 4px;
          z-index: 3;
          left: 0;
          margin-top: 8px;
          .angle {
            width: 0;
            height: 0;
            border-top: 6px solid transparent;
            border-left: 6px solid transparent;
            border-bottom: 6px solid var(--item-bg-color);
            border-right: 6px solid transparent;
            position: absolute;
            top: -12px;
            left: v-bind('state.countiesStyleLeft');
          }
          .counties-item {
            margin: 5px;
            margin-top: 20px;
            font-size: 12px;
            font-weight: 300;
            color: rgba(255, 255, 255, 0.8);
            line-height: 17px;
            cursor: pointer;
            border-bottom: 1px solid transparent;
            &:hover {
              color: var(--white-color);
            }
          }
        }
      }
    }
  }
}
</style>
