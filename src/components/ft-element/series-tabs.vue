<!--
 * @Author: Su
 * @Date: 2022-01-18 10:39:48
 * @LastEditTime: 2024-03-05 15:26:51
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\series-tabs.vue
-->
<template>
  <div class="ft-series-tabs" :style="`width: ${computedTabsBoxWidth + 39}px;`">
    <i :class="disabledIcon[0]" @click="slide('left')"></i>
    <i :class="disabledIcon[1]" @click="slide('right')"></i>
    <div :style="`width: ${computedTabsBoxWidth}px; overflow: hidden; margin-left: 20px;`">
      <el-tabs
        v-model="active"
        :tab-position="parentOption.position"
        :type="parentOption.type"
        :stretch="false"
        @tab-click="handleClick"
      >
        <el-tab-pane
          :name="index + ''"
          v-for="(column, index) in columnOption"
          :key="column"
          :label="column.name || column"
        >
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ft-series-tabs',
  props: {
    option: {
      type: Object,
      required: true,
      default: () => {
        return {};
      }
    },
    tabsBoxWidth: {
      type: Number,
      default: 243
    }
  },
  data() {
    return {
      active: '0',
      disabledIcon: ['iconfont-zuojiantou', 'iconfont-youjiantou'],
      marginLeft: 0,
      tabsMaxNum: 5,
      optionWidth: 48
    };
  },
  watch: {
    active() {
      this.$emit('change', this.tabsObj);
    },
    columnOption: {
      handler(newVal, oldVal) {
        this.optionLength = newVal.length;
        if (newVal.length !== oldVal.length) {
          this.active = (newVal.length - 1).toString();
          const maxVisibleTabs = Math.floor(this.computedTabsBoxWidth / this.optionWidth);
          if (newVal.length >= maxVisibleTabs) {
            this.marginLeft = -1 * (newVal.length - maxVisibleTabs) * this.optionWidth;
          }
        }
        if (Number(this.active) >= newVal.length) {
          this.active = (newVal.length - 1).toString();
        }
      },
      deep: true
    },
    tabsBoxWidth: {
      handler() {
        const maxVisibleTabs = Math.floor(this.computedTabsBoxWidth / this.optionWidth);
        this.tabsMaxNum = maxVisibleTabs;
      },
      immediate: true
    }
  },
  computed: {
    tabsObj() {
      return this.columnOption[this.active];
    },
    parentOption() {
      return this.option;
    },
    columnOption() {
      return this.parentOption || [];
    },
    optionLength() {
      return this.columnOption.length || 0;
    },
    computedTabsBoxWidth() {
      return this.tabsBoxWidth;
    }
  },
  methods: {
    // tabs click
    handleClick(item) {
      this.$emit('tabClick', item);
    },
    changeTabs(active) {
      this.active = String(active);
    },
    slide(direction) {
      const active = Number(this.active);
      switch (direction) {
        case 'left':
          if (active > 0) {
            this.active = String(active - 1);
          }
          break;
        case 'right':
          if (active >= 0 && active < this.columnOption.length - 1) {
            this.active = String(active + 1);
          }
          break;
        default:
          break;
      }
      const isRight = this.optionLength * this.optionWidth > this.computedTabsBoxWidth;
      if (direction === 'left' && this.marginLeft + this.optionWidth <= 0) {
        this.marginLeft = Number(this.marginLeft) + Number(this.optionWidth);
      }
      if (
        direction === 'right' &&
        isRight &&
        this.optionLength > this.tabsMaxNum &&
        (-1 * this.marginLeft) / this.optionWidth + this.tabsMaxNum < this.optionLength
      ) {
        this.marginLeft = Number(this.marginLeft) - Number(this.optionWidth);
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.ft-series-tabs {
  position: relative;
  height: 30px;
  margin-left: 16px;
  background: #3d404c !important;
  opacity: 0.8;
  margin-bottom: 10px;
  :deep(.el-tabs) {
    height: 30px !important;
    line-height: 30px !important;
    // margin-top: 3px;
    .el-tabs__header {
      // margin: 0;
      height: 100% !important;
    }
    .el-tabs__active-bar {
      top: 25px !important;
      width: 48px !important;
      height: 2px;
      background: var(--system-linear-color);
      opacity: 0.8;
    }
    .el-tabs__nav-scroll {
      height: 100%;
    }
    .el-tabs__item {
      padding: 0;
      font-size: 12px;
      width: 48px !important;
      text-align: center;
      color: #b4b7c1;
      &.is-active {
        background: transparent !important;
        color: #8b58e7 !important;
        position: relative;
        &::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 2px;
          background: #8b58e7;
          bottom: 0;
          z-index: 1;
        }
      }
    }
    .el-tabs__nav {
      width: fit-content !important;
      height: 27px;
    }
    .el-tabs__nav-wrap::after {
      background-color: #3d404c;
    }
    .el-tabs__nav-wrap.is-scrollable {
      padding: 0;
    }
    .el-tabs__nav-prev,
    .el-tabs__nav-next {
      display: none;
    }
  }

  .is-active {
    background-color: #3d404c !important;
    background-image: none !important;
    font-size: 12px;
    font-family: Source Han Sans CN-Normal, Source Han Sans CN;
    font-weight: 400;
    color: #9483ff !important;
    line-height: 14px;
  }

  i {
    position: absolute;
    // top: 10px;
    width: 6px;
    height: 10px;
    opacity: 1;
    color: #b4b7c1;
    cursor: pointer;
    &:nth-child(1) {
      left: 4px;
    }
    &:nth-child(2) {
      right: 12px;
    }
  }
}
</style>
