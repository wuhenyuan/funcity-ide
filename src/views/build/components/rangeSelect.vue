<template>
  <div class="range-select-container" @click.stop="handleRangeClick($event)">
    <div class="range-header flex flex-center">
      <span class="range-header-title" @click="handleDrop">fun城市</span>
      <span
        :class="`iconfont  ${!state.dropVisible ? 'iconfont-youjiantou' : 'iconfont-zuojiantou'}`"
      ></span>
    </div>
    <!-- 下拉 -->
    <div v-if="state.dropVisible" class="range-drop-down vivify pullDown">
      <ft-input
        v-model="state.searchContent"
        :prefix="state.prefixIcon"
        placeholde="搜索区域"
        :clearable="true"
        @change="handleSearch"
      />
      <!-- 热门城市  存在已选中城市 其他城市置灰-->
      <div class="hotCities flex flex-wrap">
        <div
          v-for="item in state.hotCity"
          :key="item"
          :class="[
            `cityItem`,
            {
              active: state.selectCityCode === item.code,
              notActive: state.selectCityCode && state.selectCityCode !== item.code
            }
          ]"
        >
          <span class="cityItem-label" @click.stop="handleHotCity(item, $event)">
            {{ item.name }}
          </span>
          <div
            v-if="state.activeHotCity === item.name"
            class="city-counties flex flex-wrap range-dialog"
          >
            <div class="angle"></div>
            <div
              v-for="subItem in item.properties"
              :key="subItem"
              :class="[`counties-item`, { active: isActiveCounties(subItem) }]"
              @click.stop="handleHotCounties(subItem)"
            >
              {{ trim(subItem.name) }}
            </div>
          </div>
        </div>
      </div>
      <div class="custom-tabs flex">
        <div
          v-for="(item, index) in state.tabsData"
          :key="item"
          :class="[`tabs-item`, { active: state.activeTab === index }]"
          @click.stop="state.activeTab = index"
        >
          {{ item.label }}
        </div>
      </div>
      <div class="city-selector">
        <div class="city-index flex flex-wrap">
          <div
            v-for="item in initCityData"
            :key="item"
            class="item item-index"
            @click.stop="handleLetter(item.name)"
          >
            {{ item.name }}
          </div>
        </div>
        <div id="groupedCitiesWrapper" class="city-wrapper thing-scroll">
          <div v-for="item in initCityData" :id="`row${item.name}`" :key="item" class="row flex">
            <div class="name letter fs-24">{{ item.name }}</div>
            <div class="content">
              <div
                v-for="subItem in item.children"
                :key="subItem"
                class="province province-item flex flex-wrap"
              >
                <div class="province-name">{{ subItem.name }}:</div>
                <div
                  v-for="city in subItem.children"
                  :key="city"
                  class="city city-item flex flex-wrap"
                >
                  <div
                    :class="[
                      `city-name`,
                      {
                        active: state.activeCity === city.name || state.selectCityCode == city.code,
                        notActive:
                          (state.activeCity || state.selectCityCode) &&
                          (state.activeCity !== city.name || state.selectCityCode !== city.code)
                      }
                    ]"
                    @click.stop="handleClickCity(city, $event)"
                  >
                    {{ city.name }}
                  </div>
                  <div
                    v-if="
                      state.activeCity === city.name &&
                      (state.selectCityCode
                        ? Number(state.selectCityCode) === Number(city.code)
                        : true)
                    "
                    :class="[
                      `city-contents flex flex-wrap  range-dialog vivify pullRight`,
                      {
                        cityContentActive: state.activeCity === city.name
                      }
                    ]"
                  >
                    <div
                      v-for="subCity in state.cityWrapper"
                      :key="subCity"
                      :class="[`item`, { active: isActiveCounties(subCity) }]"
                      @click.stop="handleHotCounties(subCity)"
                    >
                      {{ trim(subCity.name) }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ranges-container">
        <div class="ranges-total-content">
          <template v-if="state.activeHotProperties.length > 0">
            <i
              class="ranges-total-close iconfont iconfont-guanbi"
              @click.stop="handleRemove('all')"
            ></i>
            <div class="ranges-total flex flex-wrap">
              <div class="ranges-list-container flex flex-wrap">
                <div
                  v-for="(item, index) in state.activeHotProperties"
                  :key="item"
                  class="ranges-item"
                >
                  {{ trim(item.name) }}
                  <i
                    class="ranges-item-close iconfont iconfont-guanbi fs-12"
                    @click.stop="handleRemove('single', item, index)"
                  ></i>
                </div>
              </div>
            </div>
          </template>

          <div v-else class="ranges-current">
            <p class="total-num-empty">
              <span>请在上方选择所需区域</span>
            </p>
          </div>
        </div>
        <div class="title-content">
          <el-popover
            placement="right"
            :width="200"
            trigger="hover"
            :teleported="false"
            content="可将当前选择范围的fun城市加载到我的图层中"
          >
            <template #reference>
              <el-button
                class="purple addToLayer"
                :data-type="Boolean(state.activeHotProperties.length)"
                @click="handleAdd"
              >
                <i class="iconfont iconfont-jiahao"></i> 添加到我的图层
              </el-button>
            </template>
          </el-popover>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, defineEmits } from 'vue';
import { allCityData } from '@/option/cityConfig';
import { ElMessageBox } from 'element-plus';
import { classifiedArray, descSortToLetter, trim, isLastFourDigitsZero } from '@/utils/util';
import { getHotCity, getCityDistrict } from '@/api/build';
// import { useStore } from 'vuex';
import { cloneDeep } from 'lodash';

const city = ['ABCFGHJLNQSTXYZ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
// const store = useStore();
const emits = defineEmits(['click']);
const state = reactive({
  allCityData: [],
  prefixIcon: `<i class="iconfont iconfont-sousuo"></i>`,
  dropVisible: false,
  activeHotCity: '',
  activeHotProperties: [],
  activeTab: 0,
  activeLetter: 'A',
  activeCity: '',
  tabsData: [
    { index: 1, label: '按省份', city: city[0] }
    // { index: 2, label: '按城市', city: city[1] }
  ],
  searchContent: '',
  // 已选中城市编码
  selectCityCode: null,
  countiesStyleLeft: 0,
  cityStyleLeft: 0,
  cityStyleTop: 0,
  hotCity: [],
  shape: [
    { content: '多边形', label: '多边形', icon: 'iconfont-24gl-square' },
    { content: '矩形', label: '矩形', icon: 'iconfont-huajuxing_0' },
    { content: '圆形', label: '圆形', icon: 'iconfont-tuozhanxiaoshouqudao' },
    { content: '上传区域文件', label: '上传区域文件', icon: 'iconfont-dingduanduiqi' }
  ],
  cityWrapper: []
});
// 监听allcityData   初始化数据
const initCityData = computed(() => {
  const { data } = classifiedArray(state.allCityData, 'initial');
  const params = Object.keys(data).map((item) => {
    return { name: item, children: data[item] };
  });

  return descSortToLetter(params, 'name');
});

// 获取热门城市数据
function getHotCityFun() {
  const hotCity = window.localStorage.getItem('hotCity');
  if (hotCity) {
    state.hotCity = JSON.parse(hotCity);
    return;
  }

  getHotCity()
    .then((res) => {
      const { result } = res.data;
      state.hotCity = result;
      return Promise.all(
        state.hotCity.map((item) => {
          const code = isLastFourDigitsZero(item.code) ? item.code + 100 : item.code;
          return getCityDistrict(code).then((params) => params.data.result);
        })
      );
    })
    .then((propertiesList) => {
      state.hotCity.forEach((item, index) => {
        // eslint-disable-next-line no-param-reassign
        item.properties = propertiesList[index];
      });
      window.localStorage.setItem('hotCity', JSON.stringify(state.hotCity));
    })
    .catch((error) => {
      console.error('获取热门城市数据失败:', error);
    });
}

const handleDrop = () => {
  state.dropVisible = !state.dropVisible;
  if (window.cityGuideDriver) {
    setTimeout(() => {
      window.cityGuideDriver.moveNext();
    }, 400);
  }
};
// 点击热门城市
const handleHotCity = (params, event) => {
  if (state.selectCityCode && params.code !== state.selectCityCode) return;
  const { offsetLeft, offsetWidth } = event.target;
  state.countiesStyleLeft = `${offsetLeft + offsetWidth / 2 - 5}px`;
  state.activeCity = null;
  state.activeHotCity = params.name === state.activeHotCity ? '' : params.name;
  if (window.cityGuideDriver) {
    setTimeout(() => {
      window.cityGuideDriver.moveNext();
    }, 100);
  }
};
const isActiveCounties = (params) => {
  const { code } = params;
  const activeCodeArr = state.activeHotProperties.map((item) => item.code);
  const isActive = activeCodeArr.filter((item) => Number(item) === Number(code));
  return isActive.length > 0;
};

/**
 * 区域选中
 * 已存在选中则取消
 */
const handleHotCounties = (params) => {
  if (state.selectCityCode === null) state.selectCityCode = params.parentNode;
  state.selectCityCode = params.parentNode;
  if (!isActiveCounties(params)) {
    state.activeHotProperties.push(params);
  } else {
    const index = state.activeHotProperties.findIndex((item) => item.name === params.name);
    state.activeHotProperties.splice(index, 1);
    state.selectCityCode = state.activeHotProperties.length > 0 ? params.parentNode : null;
  }
  if (window.cityGuideDriver) {
    setTimeout(() => {
      window.cityGuideDriver.moveNext();
    }, 500);
  }
};
// 省份单词选中
const handleLetter = (params) => {
  state.activeLetter = params;
  const { offsetTop } = document.getElementById(`row${params}`);
  // 滚动到指定位置
  document.getElementById('groupedCitiesWrapper').scrollTo({ top: offsetTop, behavior: 'smooth' }); // 平滑滚动到目标位置
};
// 按省份---点击市展开
const handleClickCity = (params, event) => {
  // 检测参数和事件对象
  if (!params || !event) {
    console.error('参数或事件对象无效');
    return;
  }

  // 判断是否选择了其他城市
  if (state.selectCityCode && params.code !== String(state.selectCityCode)) return;

  const { offsetLeft, offsetTop, offsetWidth } = event.target;

  // 更新城市样式位置
  state.cityStyleTop = `${offsetTop + 18}px`;
  state.cityStyleLeft = `${offsetLeft - offsetWidth / 2 - 16}px`;

  // 切换激活城市状态
  state.activeCity = params.name === state.activeCity ? '' : params.name;

  // 平滑滚动到目标位置
  if (state.activeCity) {
    const groupedCitiesWrapper = document.getElementById('groupedCitiesWrapper');
    if (groupedCitiesWrapper) {
      groupedCitiesWrapper.scrollTop = offsetTop - 24;
    }
  }

  state.activeHotCity = null;

  // 根据搜索内容更新城市列表
  if (state.searchContent) {
    state.cityWrapper = params?.children || [];
    // 当没有子城市时重置激活城市
    if (!state.cityWrapper.length) {
      state.activeCity = null;
    }
  } else if (state.activeCity) {
    state.cityWrapper =
      params?.children?.length > 0
        ? params.children
        : [{ ...params, code: params.code, parentNode: params.code }];
  }
};

// 删除已选数据
const handleRemove = (type, params, index) => {
  const label = type === 'all' ? '是否确认清除全部已选数据' : `是否确认清除【${params.name}】`;
  ElMessageBox.confirm(label, '警告', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    if (type === 'all') {
      state.activeHotProperties = [];
    } else state.activeHotProperties.splice(index, 1);
    // 已选数据为空 重置已选城市编码
    if (state.activeHotProperties.length === 0) state.selectCityCode = null;
  });
};
// 点击空白区域 关闭区域选择
const handleRangeClick = (e) => {
  // 防止点击图形等情况
  if (typeof e.target.className !== 'string') return;
  if (e.target.className && e.target.className.indexOf('range-dialog') >= 0) return;
  state.activeHotCity = null;
  state.activeCity = null;
};
// 添加到我的图层
const handleAdd = () => {
  if (state.activeHotProperties.length === 0) return;
  const params = {
    areaCodeArr: state.activeHotProperties.map((item) => item.code),
    cityAreaCode: state.activeHotProperties[0].parentNode
  };
  emits('click', params);
  // 关闭添加城市引导
  window.cityGuideDriver?.destroy();
  state.activeHotProperties = [];
  state.selectCityCode = null;
  state.dropVisible = false;
  state.activeHotCity = null;
  state.activeCity = null;
};
function fuzzySearch(data, keyword) {
  const result = [];

  const searchInChildren = (children) => {
    const foundChildren = [];

    children.forEach((child) => {
      // 递归处理子节点
      const childMatches = searchInChildren(child.children || []);
      if (
        child.name.indexOf(keyword) >= 0 ||
        child?.pinyin?.indexOf(keyword) >= 0 ||
        childMatches.length > 0
      ) {
        foundChildren.push({
          ...child,
          children: childMatches
        });
      }
    });

    return foundChildren;
  };

  data.forEach((item) => {
    const matchedChildren = searchInChildren(item.children || []);
    if (item.name.indexOf(keyword) >= 0 || matchedChildren.length > 0) {
      result.push({
        ...item,
        children: matchedChildren
      });
    }
  });

  return result;
}

// 搜索
const handleSearch = () => {
  const allCityDataClone = cloneDeep(allCityData);
  // 有搜索内容时
  if (state.searchContent) {
    state.allCityData = fuzzySearch(allCityDataClone, state.searchContent);
  } else {
    // 重置
    state.allCityData = allCityDataClone;
    state.activeCity = null;
    state.cityWrapper = [];
  }
};
onMounted(() => {
  state.allCityData = cloneDeep(allCityData);
  nextTick(() => {
    getHotCityFun();
  });
});
</script>

<style lang="scss" scoped>
.range-select-container {
  position: fixed;
  left: 320px;
  top: 80px;
  color: var(--ft-color-white);
  max-width: 360px;
  transition: all 0.5s ease;
  & > * {
    user-select: none;
  }
  .notActive {
    opacity: 0.5;
    cursor: not-allowed;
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
      color: var(--ft-color-white);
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
        &.active {
          color: var(--system-color);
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
            // margin-top: 20px;
            font-size: 12px;
            font-weight: 300;
            color: rgba(255, 255, 255, 0.8);
            line-height: 17px;
            cursor: pointer;
            border-bottom: 1px solid transparent;
            &:hover {
              color: var(--ft-color-white);
            }
            &.active {
              color: var(--system-color);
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
    color: var(--ft-color-white);
    line-height: 17px;
    cursor: pointer;
  }
  .city-wrapper {
    padding: 5px;
    overflow-x: hidden;
    overflow-y: auto;
    max-height: calc(100vh - 310px);
    height: 150px;
    position: relative;
  }
  .row {
    margin-bottom: 10px;
    .name {
      padding: 0 15px 6px 3px;
      font-weight: 500;
      width: 24px;
    }
    .content {
      margin-top: 4px;
      .province {
        text-align: left;
        margin-bottom: 10px;
        justify-content: flex-start;
        align-items: baseline;
        &-name {
          font-size: 14px;
          padding-right: 10px;
        }
      }
      .city {
        font-size: 12px;
        font-weight: 300;
        color: var(--ft-color-white);
        transition: all 0.3s;
        display: flex;
        flex-direction: column;
        padding-right: 16px;
        margin-top: 8px;
        &-name {
          cursor: pointer;
          &.active {
            color: var(--system-color);
            font-weight: 200;
            opacity: 1 !important;
          }
        }
        .city-contents {
          width: calc(100% - 68px);
          position: absolute;
          left: 44px;
          top: 30px;
          background-color: var(--item-bg-color);
          border-radius: 4px;
          padding: 2px 6px 5px;
          min-height: 17px;
          align-items: center;
          z-index: 3;
          &.cityContentActive {
            top: v-bind('state.cityStyleTop');
          }
          .item {
            margin: 5px 5px 0;
            height: 17px;
            font-size: 12px;
            font-weight: 300;
            color: hsla(0, 0%, 100%, 0.8);
            line-height: 17px;
            cursor: pointer;
            border-bottom: 1px solid transparent;
            &.active {
              color: var(--system-color);
            }
          }
        }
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
    padding: 10px 0 10px 10px;
    position: relative;
    .ranges-total-close {
      position: absolute;
      right: 10px;
      top: 2px;
      font-size: 12px;
      cursor: pointer;
    }
    .ranges-total {
      justify-content: space-between;
      position: relative;
      .ranges-list-container {
        // margin: 0 30px 0 0;
        width: 100%;
        max-height: 60px;
        overflow: hidden;
        overflow-y: auto;
        .ranges-item {
          position: relative;
          padding: 0px 15px 0px 5px;
          margin-right: 5px;
          margin-bottom: 5px;
          cursor: pointer;
          font-size: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          line-height: 26px;
          height: 26px;
          letter-spacing: 1.2px;
          .ranges-item-close {
            position: absolute;
            right: 3px;
          }
          &:hover {
            background: rgba(255, 255, 255, 0.3);
          }
        }
      }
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
        color: var(--ft-color-white);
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
    &[data-type='false'] {
      opacity: 0.3;
      // pointer-events: none;
    }
  }
}
</style>
