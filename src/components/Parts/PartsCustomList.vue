<template>
  <div class="parts-customlist" ref="listRef">
    <div class="list-title">
      <div class="title-bg">
        <span class="title-name">{{ title }}</span>
      </div>
      <div class="title-txt">
        <span class="title-value">{{ total }}</span>
        <span class="title-unit">分钟</span>
      </div>
    </div>
    <div class="list-content">
      <div class="list-item" v-for="item in listData" :key="item">
        <div class="item-bg" :class="item.icon">
          <div class="bg-progress">
            <span class="bg-name">{{ item.name }}</span>
            <div
              class="bg-linear setSlideWidth"
              :style="{
                width: `${item.value / 0.6}%`
              }"
            >
              <div class="item-txt">
                <span class="txt-value">{{ item.value }}</span>
                <span class="txt-unit">分钟</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { defineComponent, onMounted, ref } from 'vue';
import { cloneDeep } from 'lodash';

export default defineComponent({
  name: 'PartsCustomList',
  props: {
    listData: {
      type: Array,
      default: () => [
        { name: '幼儿园', value: 15, icon: 'kindergarten-active' },
        { name: '小学', value: 30, icon: 'primary-school-active' },
        { name: '中学', value: 38, icon: 'middle-school-active' },
        { name: '综合医院', value: 60, icon: 'hospital-active' },
        { name: '大型文化体育馆', value: 45, icon: 'gym' }
      ]
    }
  },
  setup(props) {
    const listRef = ref(null);
    const total = ref(0);
    const title = ref('公共设施平均步行时间');

    onMounted(() => {
      const curData = cloneDeep(props.listData);
      total.value = curData.reduce((a, b, i) => {
        if (i !== curData.length - 1) {
          return a.value ? a.value + b.value : a + b.value;
        }
        return (a + b.value) / curData.length;
      });
      // 默认
      listRef.value.querySelectorAll('.list-item').forEach((element, i) => {
        const curWidth = `${curData[i].value / 0.6}%`;
        element.style.setProperty('--width', curWidth);
      });
    });

    return {
      listRef,
      total,
      title
    };
  }
});
</script>
<style lang="scss" scoped>
.parts-customlist {
  height: 100%;
  font-family: 'AlibabaPuHuiTiR';
  .list-title {
    height: 200px;
    position: relative;
    .title-bg {
      height: 100%;
      background: url('@/assets/images/service/title-bg.png') no-repeat;
      background-size: 100% 100%;
      .title-name {
        color: #3ce9ff;
        font-size: 28px;
        display: inline-block;
        transform: translate(0, 50%);
      }
    }
    .title-txt {
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translate(-50%, 0);
      .title-value {
        color: #ffffff;
        font-size: 48px;
      }
      .title-unit {
        color: #d1d1d1;
        font-size: 28px;
      }
    }
  }
  .list-content {
    height: calc(100% - 200px);
    .list-item {
      height: calc(100% / 5);
      position: relative;
      --width: 50%;
      .item-bg {
        height: 100px;
        width: calc(100% - 100px);
        background: url('@/assets/images/service/subtitle-bg.png') no-repeat;
        background-size: 100% 100%;
        position: absolute;
        left: 50px;
        bottom: 0;
        .bg-progress {
          height: 15px;
          position: absolute;
          top: 45px;
          left: 132.5px;
          width: calc(100% - 206.25px);
          text-align: left;
          .bg-linear {
            width: 0;
            height: 100%;
            display: inline-block;
            vertical-align: top;
            background-image: linear-gradient(90deg, #4facfe, #00f2fe);
            transition: all 0.5s linear;
            position: relative;
          }
          .bg-name {
            font-size: 28px;
            color: #3ce9ff;
            position: absolute;
            left: 5px;
            top: -45px;
          }
        }
        &::before,
        &::after {
          content: '';
          width: 80px;
          height: 80px;
          background: url('@/assets/images/service/time.png') no-repeat;
          background-size: 100% 100%;
          background-position: 0 2px;
          position: absolute;
          top: 50%;
          right: -2.5px;
          transform: translate(0, -50%);
        }
        &::after {
          width: 150px;
          height: 150px;
          left: 0;
          background-image: url('@/assets/images/service/kindergarten-active.png');
          background-position: -10px 0;
        }
        &.kindergarten-active::after {
          background-image: url('@/assets/images/service/kindergarten-active.png');
        }
        &.primary-school-active::after {
          background-image: url('@/assets/images/service/primary-school-active.png');
        }
        &.middle-school-active::after {
          background-image: url('@/assets/images/service/middle-school-active.png');
        }
        &.hospital-active::after {
          background-image: url('@/assets/images/service/hospital-active.png');
        }
        &.gym::after {
          background-image: url('@/assets/images/service/gym.png');
        }
      }
      .item-txt {
        position: absolute;
        right: 0;
        bottom: 35px;
        transform: translate(50%, 0);
        box-shadow: inset 0 0 12px #008aff, inset 0 0 12px #008aff, inset 0 0 12px #008aff;
        padding: 5px 15px;
        height: 50px;
        width: 80px;
        line-height: 50px;
        text-align: center;
        .txt-value {
          font-size: 32px;
        }
        .txt-unit {
          color: #d1d1d1;
        }
        &::after {
          content: '▼';
          font-size: 20px;
          color: #008aff;
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translate(-50%, 0);
          height: 20px;
          line-height: 20px;
        }
      }
    }
  }
}
.setSlideWidth {
  animation: slideWidth 15s linear infinite;
}
@keyframes slideWidth {
  0% {
    width: 0;
  }
  50%,
  100% {
    width: var(--width);
  }
}
</style>
