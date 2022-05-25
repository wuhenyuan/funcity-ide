<template>
  <div class="header-menu" ref="menuRef">
    <!-- 一层 -->
    <el-menu
      class="menu-main"
      mode="horizontal"
      :default-active="activeName"
      background-color="rgba(0,0,0,0)"
      @select="onMenuSelect"
      active-text-color="#ffffff"
    >
      <el-menu-item v-for="(item, index) in menuList" :key="item.index" :index="item.index">
        <div>
          <span class="text-bg"></span>
          <span class="text-color" :data-name="item.name">
            <i :class="['text-color-icon', 'text-color-icon-' + index]"></i>
            {{ item.name }}
          </span>
        </div>
      </el-menu-item>
    </el-menu>
    <!-- 二层 -->
    <div
      :class="{ 'menu-sub': true, 'has-child': menuListChild && menuListChild.length }"
      :style="{ transform: `translateX(${moveTranslate}px)` }"
    >
      <ul>
        <li
          :class="{ 'list-item ': true, disabled: current.disabled }"
          v-for="(current, index) in menuListChild"
          :key="current.index"
          @click="onSubmenuSelect($event, current, index)"
        >
          <span class="text-bg"></span>
          <span class="text-color">{{ current.name }}</span>
        </li>
      </ul>
    </div>
    <!-- 三层-五层 -->
    <el-menu
      class="menu-tab"
      :unique-opened="true"
      :default-active="defaultActive"
      background-color="rgba(0,0,0,0)"
      text-color="#37e8fa"
      menu-trigger="click"
      @select="onTabsSelect"
      @open="onTabsOpen"
    >
      <HeaderTabs :menuData="menuTabsList" />
    </el-menu>
    <HeaderLegend />
    <div
      ref="maskRef"
      :class="{ 'mask-layout': true, 'is-visible': showMask }"
      @dblclick="showMask = false"
    ></div>
  </div>
</template>
<script>
import {
  defineComponent,
  onMounted,
  reactive,
  ref,
  toRefs,
  watch,
  onBeforeUnmount,
  computed,
  nextTick
} from 'vue';
import { useStore } from 'vuex';
import { cloneDeep, debounce, throttle } from 'lodash';
import headerMenu from '../../config/headerConfig';
import HeaderTabs from './HeaderTabs.vue';
import HeaderLegend from './HeaderLegend.vue';

const globalData = cloneDeep(headerMenu);
export default defineComponent({
  name: 'HeaderMenu',
  components: {
    HeaderTabs,
    HeaderLegend
  },
  setup() {
    const store = useStore();
    const menuRef = ref(null);
    const moveTranslate = ref(0);
    const maskRef = ref(null);
    const state = reactive({
      activeName: computed(() => store.state.active.menu || '2'),
      defaultActive: '',
      // defaultTwin: false,
      showMask: false
    });

    const menuList = ref([...headerMenu]);
    const menuListChild = ref([...globalData[state.activeName - 1].children]);
    const menuTabsList = ref([]);

    const setPosition = (key) => {
      nextTick(() => {
        // 位置
        if (!menuRef.value) return;
        const currentDom = menuRef.value.querySelectorAll('.menu-main .el-menu-item')[key];
        if (currentDom) moveTranslate.value = currentDom.offsetLeft || 0;
      });
    };
    const setSelectActive = debounce(({ classname, index, extend }) => {
      if (extend) {
        menuRef.value.querySelectorAll(extend).forEach((c) => {
          c.classList.remove('is-active');
        });
      }
      // 状态
      const currentList = menuRef.value.querySelectorAll(`${classname}`);
      if (currentList)
        currentList.forEach((c, i) => {
          if (i === index) c.classList.add('is-active');
          else c.classList.remove('is-active');
        });
    }, 100);

    const setDefaultTab = debounce(() => {
      setSelectActive({
        classname: `.menu-tab .sub-${state.defaultActive} .el-submenu__title`,
        index: 0
      });
    }, 100);

    onMounted(() => {
      setSelectActive({ classname: '.menu-sub .list-item', index: 0 });
      setPosition(state.activeName - 1);
      maskRef.value.addEventListener('animationend', () => {
        state.showMask = false;
      });
    });

    onBeforeUnmount(() => {
      maskRef.value.removeEventListener('animationend', () => {
        state.showMask = false;
      });
    });

    const handleTabInfo = (info) => {
      // 默认选中选项一
      if (info.page) {
        state.defaultActive = `${info.index}`;
        if (info.children && info.children.length) setDefaultTab();
        store.commit('updateActiveField', { fields: ['menuInfo'], values: [info] });
      } else if (info.children[0] && !info.children[0].disabled) {
        state.defaultActive = `${info.children[0].index}`;
        store.commit('updateActiveField', { fields: ['menuInfo'], values: [info.children[0]] });
      }
    };

    watch(
      () => store.state.active.menu,
      (curKey, nextKey) => {
        if (curKey === nextKey) return;
        menuListChild.value = globalData[curKey - 1].children;
        menuTabsList.value = [];
        setPosition(curKey - 1);
        // 2021-12-15
        const subItem = cloneDeep(menuListChild.value[0]);
        if (!subItem) {
          store.commit('updateActiveField', {
            fields: ['menuInfo'],
            values: [globalData[curKey - 1]]
          });
          return;
        }
        // 若二级菜单存在page
        setSelectActive({ classname: '.menu-sub .list-item', index: 0 });
        if (subItem.page) {
          const curInfo = cloneDeep(menuListChild.value[0]);
          store.commit('updateActiveField', { fields: ['menuInfo'], values: [curInfo] });
        } else {
          menuTabsList.value = subItem.children;
          const curInfo = cloneDeep(menuTabsList.value[0]);
          handleTabInfo(curInfo);
        }
      }
    );

    /**
     * method: onMenuSelect 一级菜单
     * params: key
     */
    const onMenuSelect = throttle((key) => {
      state.showMask = true;
      store.commit('updateActiveField', { fields: ['menu'], values: [`${key}`] });
    }, 500);

    /**
     * method: onSubmenuSelect 二级菜单
     * params: event...info...index
     */
    const onSubmenuSelect = throttle((event, info, index) => {
      event.stopPropagation();
      if (info.disabled) return;
      state.showMask = true;
      setSelectActive({ classname: '.menu-sub .list-item', index });
      const tabsList = menuListChild.value.find((c) => c.index === info.index);
      menuTabsList.value = tabsList.children && tabsList.children.length ? tabsList.children : [];
      // 默认选中选项一
      const curInfo =
        menuTabsList.value && menuTabsList.value.length
          ? cloneDeep(menuTabsList.value[0])
          : cloneDeep(info);
      if (curInfo.disabled) return;
      handleTabInfo(curInfo);
    }, 500);

    /**
     * method: onTabsSelect 子级菜单
     * params: index,indexPath
     */
    const onTabsSelect = throttle((index, indexPath) => {
      state.showMask = true;
      let currentMenu = cloneDeep(menuTabsList.value);
      indexPath.forEach((idx) => {
        currentMenu = currentMenu.children
          ? currentMenu.children.find((c) => c.index === idx)
          : currentMenu.find((c) => c.index === idx);
      });

      if (!currentMenu.children || !currentMenu.children.length)
        setSelectActive({
          classname: `.menu-tab .sub-${index}`,
          index: 0,
          extend: `.menu-tab .el-submenu .is-active`
        });
      store.commit('updateActiveField', { fields: ['menuInfo'], values: [currentMenu] });
    }, 500);

    /**
     * method: onTabsOpen 子级菜单展開
     * params: index
     */
    const onTabsOpen = throttle((index) => {
      setSelectActive({
        classname: `.menu-tab .sub-${index} .el-submenu__title`,
        index: 0,
        extend: `.menu-tab .is-active`
      });
      const countLen = index.match(new RegExp('-', 'g'));
      let subMenuInfo = menuTabsList.value.find((k) => k.index === index);
      if (countLen.length > 2) {
        subMenuInfo = menuTabsList.value
          .find((c) => {
            return c.index === index.substr(0, index.lastIndexOf('-'));
          })
          .children.find((k) => k.index === index);
      }
      if (subMenuInfo.page)
        store.commit('updateActiveField', {
          fields: ['menuInfo'],
          values: [cloneDeep(subMenuInfo)]
        });
    }, 500);

    return {
      ...toRefs(state),
      menuRef,
      maskRef,
      moveTranslate,
      menuTabsList,
      menuList,
      menuListChild,
      onMenuSelect,
      onSubmenuSelect,
      onTabsSelect,
      onTabsOpen
    };
  }
});
</script>
<style lang="scss" scoped>
.header-menu {
  width: 100%;
  color: #00fced;
  position: relative;
  pointer-events: none;
  .el-menu {
    border-bottom: none;
    margin-bottom: 0.05rem;
    pointer-events: visible;
    .el-menu-item {
      margin: 0 0.16rem;
      padding: 0 0.05rem;
      height: 0.85rem;
      line-height: 0.85rem;
      font-size: 0.44rem;
      font-family: 'YouSheBiaoTiHei';
      letter-spacing: 0.01rem;
      .text-color {
        background-image: -webkit-linear-gradient(bottom, #00fced, #f4fcfe, #f4fcfe);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        padding: 0 0.1rem 0 0.6rem;
        &::after {
          content: attr(data-name);
          height: 100%;
          position: absolute;
          left: 0.65rem;
          top: -0.025rem;
          text-shadow: 0.025rem -0.025rem 0 #3f484b;
          line-height: 1rem;
          z-index: -1;
        }
        .text-color-icon {
          height: 0.65rem;
          width: 0.65rem;
          background-repeat: no-repeat;
          background-size: 100% 100%;
          position: absolute;
          top: 50%;
          left: 0;
          transform: translate(0, -50%);
        }
        .text-color-icon-0 {
          background-image: url('../../assets/images/menu/class-a-1.png');
        }
        .text-color-icon-1 {
          background-image: url('../../assets/images/menu/class-a-2.png');
        }
        .text-color-icon-2 {
          background-image: url('../../assets/images/menu/class-a-3.png');
        }
        .text-color-icon-3 {
          background-image: url('../../assets/images/menu/class-a-4.png');
        }
      }
      &:hover {
        background-color: transparent !important;
      }
      &.is-active {
        text-shadow: 0 0 10px #ffffff;
        border-bottom: none;
        .text-color {
          text-shadow: 0 0 0.15rem #f9aa65, 0.025rem -0.025rem 0 #f9aa65;
          background: none;
          -webkit-background-clip: unset;
          -webkit-text-fill-color: unset;
          .text-color-icon-0 {
            background-image: url('../../assets/images/menu/class-a-1-active.png');
          }
          .text-color-icon-1 {
            background-image: url('../../assets/images/menu/class-a-2-active.png');
          }
          .text-color-icon-2 {
            background-image: url('../../assets/images/menu/class-a-3-active.png');
          }
          .text-color-icon-3 {
            background-image: url('../../assets/images/menu/class-a-4-active.png');
          }
        }
      }
      &.is-active .text-bg {
        width: 100%;
        height: 100%;
        background: url('../../assets/images/menu/class-a-active.png') no-repeat;
        background-size: 100% 100%;
        position: absolute;
        top: 0;
        left: 0;
        z-index: -1;
      }
      &::after {
        content: '';
        width: 0.015rem;
        height: 0.25rem;
        background-color: #535152;
        position: absolute;
        top: 50%;
        right: -0.15rem;
        transform: translate(0, -50%);
      }
      &:nth-last-of-type(1)::after {
        content: none;
      }
    }
  }
  .menu-sub {
    transform: translateZ(0);
    padding: 0.025rem 0.16rem;
    margin-bottom: 0.25rem;
    pointer-events: visible;
    &.has-child::before {
      content: '▶';
      color: #ffffff;
      font-size: 0.25rem;
      position: absolute;
      left: 0;
      top: 50%;
      transform: translate(0, -50%);
      text-shadow: 0 0 0.2rem #00feff;
      opacity: 0;
    }
    & > ul {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      list-style: none;
      padding: 0;
      margin: 0;
      .list-item {
        margin: 0 0.1rem;
        padding: 0.15rem 0.25rem;
        cursor: pointer;
        font-size: 0.32rem;
        font-family: AlibabaPuHuiTiM;
        letter-spacing: 0.011rem;
        line-height: 0.32rem;
        position: relative;
        background: url('../../assets/images/menu/class-b.png') no-repeat;
        background-size: 100% 100%;
        &.is-active {
          background: none;
          .text-color {
            // background-image: -webkit-linear-gradient(bottom, #00fced, #f4fcfe, #f4fcfe);
            // -webkit-background-clip: text;
            // -webkit-text-fill-color: transparent;
            color: #ffffff;
            // text-shadow: -0.015rem -0.015rem 0 #c4b9ad;
            pointer-events: none;
          }
          .text-bg {
            width: 100%;
            height: 100%;
            background: url('../../assets/images/menu/class-b-active.png') no-repeat;
            background-size: 100% 100%;
            pointer-events: none;
            position: absolute;
            top: 0;
            left: 0;
            z-index: -1;
          }
        }
        &.disabled {
          cursor: not-allowed;
          filter: grayscale(1);
          color: #6a6a6a;
        }
      }
    }
  }
  .menu-tab {
    // width: 20%;
    width: fit-content;
    text-align: left;
    border: none;
    transform: translate(1rem, 0);
    pointer-events: visible;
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
