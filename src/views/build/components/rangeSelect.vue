<template>
  <div class="range-select-container">
    <div class="range-header flex flex-center">
      <span class="range-header-title" @click="handleDrop">fun城市</span>
      <span
        :class="`iconfont  ${!state.dropVisible ? 'iconfont-youjiantou' : 'iconfont-zuojiantou'}`"
      ></span>
    </div>
    <!-- 下拉 -->
    <div class="range-drop-down vivify pullDown" v-if="state.dropVisible">
      <ft-input :prefix="state.prefixIcon" placeholde="搜索区域" />
      <!-- 热门城市 -->
      <div class="hotCities flex flex-wrap">
        <div class="cityItem" v-for="item in hotCity" :key="item">
          <span class="cityItem-label" @click.stop="handleHotCity(item, $event)">
            {{ item.name }}
          </span>
          <div class="city-counties flex flex-wrap" v-if="state.activeHotCity === item.name">
            <div class="angle"></div>
            <div
              class="counties-item"
              @click="handleHotCounties(subItem)"
              v-for="subItem in item.properties"
              :key="subItem"
            >
              {{ subItem.name }}
            </div>
          </div>
        </div>
        <div class="cityItem free">
          <span class="cityItem-label">样例</span>
        </div>
      </div>
      <!-- tabs -->
      <div class="custom-tabs flex">
        <div
          :class="[`tabs-item`, { active: state.activeTab === index }]"
          v-for="(item, index) in state.tabsData"
          :key="item"
          @click="state.activeTab = index"
        >
          {{ item.label }}
        </div>
      </div>
      <div class="city-selector">
        <div class="city-index flex flex-wrap">
          <div
            class="item item-index"
            v-for="item in state.tabsData[state.activeTab].city"
            :key="item"
            @click="handleLetter(item)"
          >
            {{ item }}
          </div>
        </div>
        <div id="groupedCitiesWrapper" class="city-wrapper thing-scroll">
          <div
            class="row flex"
            :id="`row${item}`"
            v-for="item in state.tabsData[state.activeTab].city"
            :key="item"
          >
            <div class="name letter fs-24">{{ item }}</div>
            <div class="content flex flex-wrap">
              <div class="city city-item" v-for="subItem in state.cityWrapper" :key="subItem">
                {{ subItem }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ranges-container">
        <div class="ranges-total-content">
          <i class="ranges-total-close iconfont iconfont-guanbi"></i>
          <div class="ranges-total flex flex-wrap"></div>
          <div class="ranges-current">
            <p class="total-num-empty">
              <span>请在上方选择所需区域</span>
            </p>
            <p class="total-num" style="display: none">
              <span class="text-big"> 0</span>个范围，共 <span class="text-big">0</span>km²，含<span
                class="text-big"
              >
                0</span
              >栋建筑<span>; 预估价格: </span> <span class="text-big text-price">0</span
              ><span>元</span>
            </p>
          </div>
        </div>
        <div class="title-content">
          <el-button class="purple">
            <i class="iconfont iconfont-jiahao"></i> 添加到我的图层
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { hotCity } from '@/option/cityConfig';

const city = ['ABCFGHJLNQSTXYZ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const state = reactive({
  prefixIcon: `<i class="iconfont iconfont-sousuo"></i>`,
  dropVisible: false,
  activeHotCity: '',
  activeHotProperties: [],
  activeTab: 0,
  city: ['ABCFGHJLNQSTXYZ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  activeLetter: 'A',
  tabsData: [
    { index: 1, label: '按省份', city: city[0] }
    // { index: 2, label: '按城市', city: city[1] }
  ],
  countiesStyleLeft: 0,
  shape: [
    { content: '多边形', label: '多边形', icon: 'iconfont-24gl-square' },
    { content: '矩形', label: '矩形', icon: 'iconfont-huajuxing_0' },
    { content: '圆形', label: '圆形', icon: 'iconfont-tuozhanxiaoshouqudao' },
    { content: '上传区域文件', label: '上传区域文件', icon: 'iconfont-dingduanduiqi' }
  ],
  cityWrapper: ['阿拉善', '鞍山', '安庆市', '安阳市', '阿里地区', '安康市']
});

const handleDrop = () => {
  state.dropVisible = !state.dropVisible;
};
const handleHotCity = (params, event) => {
  const { offsetLeft, offsetWidth } = event.target;
  state.countiesStyleLeft = `${offsetLeft + offsetWidth / 2 - 5}px`;
  state.activeHotCity = params.name === state.activeHotCity ? '' : params.name;
};
/**
 * 区域选中
 * 已存在选中则取消
 */
const handleHotCounties = (params) => {
  state.activeHotProperties.push(params);
  console.log(
    '%c [ state.activeHotProperties ]-76',
    'font-size:13px; background:#a67284; color:#eab6c8;',
    JSON.stringify(state.activeHotProperties)
  );
};
// 省份单词选中
const handleLetter = (params) => {
  state.activeLetter = params;
  const { offsetTop } = document.getElementById(`row${params}`);
  // 滚动到指定位置
  document.getElementById('groupedCitiesWrapper').scrollTo({ top: offsetTop, behavior: 'smooth' }); // 平滑滚动到目标位置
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
      margin-bottom: 10px;
      .cityItem {
        padding: 5px 10px 0 0;
        height: 22px;
        font-size: 12px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.7);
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
.custom-tabs {
  height: 30px;
  line-height: 30px;
  font-size: 14px;
  border-bottom: 1px solid #373a47;
  .tabs-item {
    // margin-right: 15px;
    padding: 0 10px;
    cursor: pointer;
    &.active {
      border-bottom: 2px solid var(--system-color);
    }
  }
}
.city-selector {
  padding-top: 10px;
  padding-bottom: 20px;
  border-bottom: 1px solid #373a47;
  .city-index .item {
    background: rgba(255, 255, 255, 0.08);
    border-radius: 4px;
    width: 24px;
    height: 24px;
    margin: 3px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 400;
    color: #fff;
    line-height: 17px;
    cursor: pointer;
  }
  .city-wrapper {
    padding: 5px;
    overflow-x: hidden;
    overflow-y: auto;
    max-height: calc(100vh - 310px);
    height: 118px;
    position: relative;
  }
  .row {
    .name {
      padding: 0 15px 6px 3px;
      font-weight: 500;
      width: 24px;
    }
    .content {
      margin-top: 4px;
      .city {
        font-size: 12px;
        font-weight: 300;
        color: var(--white-color);
        transition: all 0.3s;
        display: flex;
        flex-direction: column;
        padding-right: 16px;
        margin-top: 5px;
      }
    }
  }
}
.ranges-container {
  padding-top: 10px;
  .ranges-total-content {
    background: rgba(255, 255, 255, 0.04);
    border-radius: 4px;
    margin-bottom: 14px;
    padding: 10px;
    position: relative;
    .ranges-total-close {
      position: absolute;
      right: 5px;
      font-size: 12px;
      cursor: pointer;
    }
    .ranges-current {
      position: static;
      display: flex;
      flex-flow: column;
      .total-num-empty {
        line-height: 48px;
        height: 48px;
        opacity: 0.3;
        font-weight: 400;
        font-size: 12px;
        color: #fff;
        letter-spacing: 0;
        text-align: center;
      }
      .total-num {
        color: rgba(255, 255, 255, 0.3);
        font-size: 12px;
        font-weight: 500;
        .text-big {
          font-size: 12px;
          margin-right: 4px;
        }
        .text-price {
          color: var(--system-color);
          opacity: 0.7;
        }
      }
    }
  }
  .el-button {
    border-radius: 8px;
    padding: 2px 10px;
    letter-spacing: 0.5px;
    i {
      margin-right: 6px;
    }
  }
}
</style>
