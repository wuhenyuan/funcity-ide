<template>
  <div class="header-tabs">
    <template v-for="menu in menuData">
      <el-submenu
        :class="['sub-' + menu.index]"
        :key="menu.index"
        :index="menu.index"
        :disabled="menu.disabled"
        v-if="menu.children"
      >
        <template #title>
          <span> {{ menu.name }} </span>
        </template>
        <HeaderTabs :menuData="menu.children" />
      </el-submenu>
      <template v-else>
        <el-menu-item
          :class="['sub-' + menu.index]"
          :key="menu.index"
          :index="menu.index"
          :disabled="menu.disabled"
        >
          <span> {{ menu.name }} </span>
        </el-menu-item>
      </template>
    </template>
  </div>
</template>
<script>
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'HeaderTabs',
  props: {
    menuData: {
      type: Array,
      required: false,
      default: () => []
    }
  }
});
</script>
<style lang="scss">
.header-tabs {
  // margin-left: 0.6rem;
  .el-submenu .header-tabs {
    margin-left: 0.23rem;
  }
  .el-menu-item,
  .el-submenu .el-menu-item,
  .el-submenu .el-submenu__title {
    color: #37e8fa;
    font-size: 0.28rem;
    background-image: url('../../assets/images/menu/class-c.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    margin: 0.1rem 0;
    height: 0.5rem;
    line-height: 0.5rem;
    min-width: 2rem;
    width: fit-content;
    text-align: center;
  }
  .el-menu-item,
  .el-submenu .el-menu-item {
    &.is-active {
      background-image: url('../../assets/images/menu/class-c-active.png');
      color: #ffffff !important;
    }
  }
  .el-submenu > .el-submenu__title.is-active,
  .el-submenu.is-opened > .el-submenu__title.is-active,
  .el-submenu.is-opened.is-active > .el-submenu__title {
    background-image: url('../../assets/images/menu/class-c-active.png');
    color: #ffffff !important;
  }
  .el-submenu .el-menu-item,
  .el-submenu .el-submenu__title {
    padding: 0 0.2rem !important;
  }
  .el-submenu .el-menu-item,
  .el-submenu .el-submenu .el-submenu__title {
    text-indent: 0.2rem;
    background-image: url('../../assets/images/menu/class-d.png');
  }
  .el-submenu .el-menu-item.is-active,
  // .el-submenu .el-submenu.is-opened > .el-submenu__title,
  .el-submenu .el-submenu.is-opened > .el-submenu__title.is-active,
  .el-submenu .el-submenu.is-opened.is-active > .el-submenu__title {
    background-image: url('../../assets/images/menu/class-d-active.png');
  }
  .el-icon-arrow-down {
    color: #00fced;
    display: none;
  }
  .el-menu-item:hover,
  .el-submenu__title:hover {
    background-color: transparent !important;
  }
  .el-menu-item.is-disabled,
  .el-submenu.is-disabled .el-submenu__title {
    opacity: 0.5;
    cursor: not-allowed;
    background: url('../../assets/images/menu/class-c.png') no-repeat !important;
    background-size: 100% 100% !important;
  }
}
</style>
