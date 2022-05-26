<template>
  <div class="parts-legend">
    <ul :class="{ 'legend-list': true, 'set-overflow': legendList.length > 6 ? true : false }">
      <li :class="['list-item ', 'text-' + item.align]" v-for="item in legendList" :key="item.name">
        <span
          :style="{
            color: `${item.color || '#999999'}`
          }"
          >{{ item.high }}</span
        >
        <span
          :class="['item-icon', 'icon-' + item.icon]"
          :style="{
            color: `${item.color || '#999999'}`,
            backgroundColor: `${item.bgColor || 'transparent'}`,
            backgroundImage: `${
              bgImage.includes(item.icon) ? getDefaultUrl(item.bgImage) : 'none'
            }`,
            borderBottomColor: `${item.bgColor || 'transparent'}`
          }"
        >
          <span v-if="item.steps"
            ><i v-for="idx in item.steps" :key="idx">{{ idx }}</i></span
          >
        </span>
        <span
          :style="{
            color: `${item.color || '#999999'}`
          }"
          >{{ item.name || item.low }}</span
        >
      </li>
    </ul>
    <div class="legend-corner">
      <span class="corner-lt"></span>
      <span class="corner-rt"></span>
      <span class="corner-lb"></span>
      <span class="corner-rb"></span>
    </div>
  </div>
</template>
<script>
import { defineComponent, ref } from 'vue';
import { getSrc } from '@/views/index';

export default defineComponent({
  name: 'PartsLegend',
  props: {
    legendList: {
      type: Array,
      default: () => []
    }
  },
  setup() {
    const bgImage = ref(['image', 'linear', 'step']);

    const getDefaultUrl = (name) => {
      return name.includes('linear') ? name : `url(${getSrc(name)})`;
    };

    return {
      bgImage,
      getDefaultUrl
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-legend {
  margin: 10px;
  font-size: 16px;
  font-family: 'AlibabaPuHuiTi-Medium';
  width: fit-content;
  max-width: 600px;
  height: fit-content;
  position: relative;
  background-image: linear-gradient(
    180deg,
    rgba(27, 44, 110, 0.8),
    rgba(27, 44, 110, 0.2),
    rgba(27, 44, 110, 0.2),
    rgba(27, 44, 110, 0.8)
  );
  &::before {
    content: '';
    width: 100%;
    height: 1px;
    background-image: linear-gradient(
      90deg,
      rgba(58, 98, 242, 0),
      rgba(58, 98, 242, 0.8),
      rgba(165, 195, 234, 0.9),
      rgba(58, 98, 242, 0.8),
      rgba(58, 98, 242, 0)
    );
    position: absolute;
    top: 0;
    left: 0;
  }
  .legend-list {
    list-style: none;
    margin: 0;
    padding: 10px;
    text-align: left;
    letter-spacing: 2px;
  }
  .list-item {
    display: flex;
    align-items: center;
    &.text-center {
      justify-content: center;
    }
    &.text-start {
      margin-top: 10px;
      align-items: flex-start;
      font-size: 14px;
      height: 30px;
      letter-spacing: 0;
      .icon-word + span {
        font-size: 18px;
      }
      .item-icon {
        margin-right: 0;
      }
      .icon-step {
        width: 100%;
        i {
          margin-top: 8px;
        }
      }
    }
    .item-icon {
      width: 40px;
      height: 10px;
      margin-right: 10px;
      display: inline-block;
      position: relative;
    }
    .icon-rect {
      width: 48px;
      height: 5px;
    }
    .icon-word {
      display: none;
    }
    .icon-word + span {
      font-size: 18px;
    }
    .icon-step {
      min-width: 80px;
      height: 15px;
      margin: 0 10px 0 0;
      & > span {
        display: flex;
        text-align: center;
        margin-top: 10px;
        i {
          flex: 1;
          font-style: unset;
          margin: 2.5px 0;
          &:nth-child(1) {
            text-align: left;
          }
          &:nth-last-of-type(1) {
            text-align: right;
          }
        }
      }
    }
    .icon-linear {
      width: 100px;
      height: 15px;
      margin: 0 10px;
    }
    .icon-image {
      width: 48px;
      height: 40px;
      // margin: 0 10px;
      background-repeat: no-repeat;
      background-size: contain;
      background-position: 50% 50%;
    }
    .icon-circle {
      width: 15px;
      height: 15px;
      margin: 0 20px 0 15px;
      border-radius: 50%;
    }
    .icon-line::after {
      content: '';
      width: 50%;
      height: 6px;
      background-color: #ffffff;
      position: absolute;
      right: 5%;
      top: 2px;
    }
    .icon-triangle {
      width: 0;
      height: 0;
      border: 15px solid transparent;
      transform: translate(0, -25%);
      margin: 0 10px;
      background-color: transparent !important;
    }
    .icon-rectBox {
      width: 48px;
      height: 20px;
    }
  }
  .legend-corner {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    pointer-events: none;
    & > span::before,
    & > span::after {
      content: '';
      width: 1px;
      height: 10px;
      background-color: #28a7ff;
      position: absolute;
      bottom: 0;
      right: 0;
    }
    & > span.corner-lt::before,
    & > span.corner-lt::after {
      left: 0;
      top: 0;
    }
    & > span.corner-rt::before,
    & > span.corner-rt::after {
      top: 0;
    }
    & > span.corner-lb::before,
    & > span.corner-lb::after {
      left: 0;
    }
    & > span.corner-lt::after {
      transform: rotate(-90deg);
      transform-origin: 0 0;
    }
    & > span.corner-rt::after {
      transform: rotate(90deg);
      transform-origin: 0 0;
    }
    & > span.corner-lb::after {
      transform: rotate(90deg);
      transform-origin: bottom;
    }
    & > span.corner-rb::after {
      transform: rotate(-90deg);
      transform-origin: bottom;
    }
  }
  .set-overflow {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    .list-item {
      flex: 0 0 50%;
    }
  }
}
</style>
