<template>
  <div class="header-legend">
    <transition name="el-zoom-in-top">
      <div class="legend-list" v-show="legendList && legendList.length">
        <el-checkbox-group v-model="activeSelect">
          <el-checkbox
            v-for="item in legendList"
            :key="item.name"
            :label="item.name"
            @change="onSelectChange(item)"
            :class="{ checkedBox: item.checkbox }"
            >{{ item.name }}</el-checkbox
          >
        </el-checkbox-group>
      </div>
    </transition>
    <transition name="el-zoom-in-top">
      <div class="legend-list-twin" v-show="legendChildList && legendChildList.length">
        <el-checkbox-group v-model="activeChildSelect">
          <el-checkbox
            v-for="item in legendChildList"
            :key="item.name"
            :label="item.name"
            @change="onSelectChange(item, true)"
          >
            {{ item.name }}
          </el-checkbox>
        </el-checkbox-group>
      </div>
    </transition>
    <div
      ref="maskRef"
      :class="{ 'mask-layout': true, 'is-visible': showMask }"
      @dblclick="showMask = false"
    ></div>
  </div>
</template>
<script>
import { defineComponent, ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useStore } from 'vuex';
import { cloneDeep, throttle } from 'lodash';

export default defineComponent({
  name: 'HeaderLegend',
  setup() {
    const store = useStore();
    const activeSelect = ref([]);
    const activeChildSelect = ref([]);
    const legendList = ref([]);
    const legendChildList = ref([]);

    const ParentLabel = ref({});
    const ListChildMap = new Map();
    const maskRef = ref(null);
    const showMask = ref(false);
    const saveActiveSelect = ref([]);

    const getLabelList = (list, info, childList) => {
      const resList = cloneDeep(list);
      return resList.map((item, index) => {
        const current = ListChildMap.get(item.pname + item.name);
        if (current) resList[index].children = current;
        else if (item.children) resList[index].children = childList;
        if (item.name === info.name && item.children) resList[index].children = childList;
        return { ...item };
      });
    };

    const onSelectChange = throttle((label, isChild) => {
      showMask.value = true;
      const curLabel = cloneDeep(label);
      console.log(123);
      if (saveActiveSelect.value.includes(label.name) && !label.checkbox) {
        activeSelect.value.push(label.name);
        return;
      }
      // default
      let labelList = cloneDeep(
        legendList.value.filter((c) => activeSelect.value.includes(c.name))
      );
      // 选中子级
      if (isChild) {
        const childList = cloneDeep(
          legendChildList.value.filter((c) => activeChildSelect.value.includes(c.name))
        );
        labelList = getLabelList(labelList, ParentLabel.value, childList);
        ListChildMap.set(ParentLabel.value.pname + ParentLabel.value.name, childList);
      } else {
        legendChildList.value = activeSelect.value.includes(curLabel.name) ? curLabel.children : [];
        labelList = getLabelList(labelList, curLabel, []);
        if (legendChildList.value && legendChildList.value.length) {
          ParentLabel.value = curLabel;
          activeChildSelect.value = [];
        }
      }
      if (labelList.findIndex((c) => c.children) < 0) ListChildMap.clear();
      // 单选一层
      if (!curLabel.checkbox && !isChild) {
        labelList = labelList.filter((k) => k.name === curLabel.name || k.checkbox);
        activeSelect.value = labelList.map((labelName) => {
          return labelName.name;
        });
      }
      // 单选二层
      if (!curLabel.checkbox && isChild) {
        activeChildSelect.value = [curLabel.name];
        labelList[0].children = labelList[0].children.filter((k) => k.name === curLabel.name);
      }
      saveActiveSelect.value = cloneDeep(activeSelect.value);
      // console.log(labelList);
      store.commit('updateActiveField', { fields: ['legend'], values: [labelList] });
    }, 500);

    watch([() => store.state.active.menu, () => store.state.active.menuInfo], (curVal) => {
      legendChildList.value = [];
      legendList.value = [];
      // 特殊处理-重要生态空间子级
      if (curVal[1].isExtend && curVal[1].subIndex) return;

      if (curVal[1].legend && curVal[1].legend.length) {
        legendList.value = cloneDeep(curVal[1].legend);
        // 默认选中第一个
        const defaultRadio = cloneDeep(legendList.value[0]);
        activeSelect.value = [defaultRadio.name];
        saveActiveSelect.value = [defaultRadio.name];
        store.commit('updateActiveField', {
          fields: ['legend'],
          values: [[defaultRadio]]
        });
      } else {
        store.commit('updateActiveField', { fields: ['legend'], values: [[]] });
      }
    });

    onMounted(() => {
      maskRef.value.addEventListener('animationend', () => {
        showMask.value = false;
      });
    });

    onBeforeUnmount(() => {
      maskRef.value.removeEventListener('animationend', () => {
        showMask.value = false;
      });
    });

    return {
      maskRef,
      showMask,
      activeSelect,
      activeChildSelect,
      legendList,
      legendChildList,
      onSelectChange
    };
  }
});
</script>
<style lang="scss">
.header-legend {
  position: fixed;
  bottom: 0.43rem;
  transform: translate(1rem, 0);
  pointer-events: visible;
  .legend-list,
  .legend-list-twin {
    padding: 0.5rem 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    background: url('../../assets/images/menu/legend-1.png') no-repeat;
    background-size: 100% 100%;
    label {
      padding: 0.15rem 0 0 0.5rem;
      margin-right: 0.3rem;
      display: flex;
      align-items: center;
      &.is-checked {
        .el-radio__label,
        .el-checkbox__label {
          color: #ffffff;
        }
        .el-radio__inner::after,
        .el-checkbox__inner::after {
          width: 0.125rem;
          height: 0.125rem;
          display: none;
        }
        .el-checkbox__inner::before {
          content: '';
          width: 0.125rem;
          height: 0.125rem;
          background-color: #ffffff;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
        }
      }
      .el-radio__input,
      .el-checkbox__input {
        vertical-align: text-bottom;
        pointer-events: none;
      }
      .el-radio__inner,
      .el-checkbox__inner {
        background: transparent;
        border-color: #00fced;
        width: 0.2rem;
        height: 0.2rem;
        position: relative;
        border-radius: 50%;
      }

      .el-radio__label,
      .el-checkbox__label {
        font-size: 0.26rem;
        letter-spacing: 0.022rem;
        color: #00fced;
      }
    }
  }
  .checkedBox {
    .el-checkbox__inner {
      width: 0.21rem !important;
      border-radius: 0 !important;
    }
    &.is-checked {
      .el-checkbox__inner::before {
        content: '' !important;
        color: #fff;
        background-color: transparent !important;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAbCAMAAAC6CgRnAAAAe1BMVEUAAAD////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////NgkbwAAAAKHRSTlMA0rgtE/v07ejWvZyThoF5cGVdWlZPSkIY3srEsKuijow8OSYgDAcGog3I6wAAAJZJREFUKM/Vz9cOgzAMQFEnTaFQVpnde/j/v7BOjKIIwjPiPBldYiWwbB98TKUuQvHzpxzJlue6cMv+jMYOyB1xBVaz0YHPqZiGyKaUy9qc6kI9J1xeMadTv6gwX5Uey4DTza65miX0Z8IlrJ2LCSTyeeQk3+Bo0JENHpvacmhhSCK7KBhR/OAcfFoqQQV+GYovTClhbn99qxT7di43XQAAAABJRU5ErkJggg==');
        font-size: 26px;
        line-height: 0px;
        width: 0.2rem !important;
        height: 0.2rem !important;
        transform: rotate(344deg) !important;
        top: 0 !important;
        left: 0 !important;
        background-size: 100% 100%;
      }
    }
  }

  .legend-list-twin {
    padding: 0.3rem 0 0.5rem 0;
    position: absolute;
    left: 100%;
    top: 0.1rem;
    background-image: url('../../assets/images/menu/legend-2.png');
    background-size: 100% 100%;
    label {
      padding: 0.1rem 0 0 0.5rem;
      margin-right: 0.3rem;
      .el-radio__label,
      .el-checkbox__label {
        font-size: 0.22rem;
      }
    }
  }
  .mask-layout {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0%;
    left: 0%;
    pointer-events: visible;
    cursor: pointer;
    transform: scale(0);
    &.is-visible {
      animation: visible 1.25s ease;
      animation-fill-mode: forwards;
    }
  }
}
@keyframes visible {
  0%,
  90% {
    transform: scale(1);
  }
  100% {
    transform: scale(0);
  }
}
</style>
