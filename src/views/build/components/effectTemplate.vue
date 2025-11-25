<template>
  <!-- 效果模板 -->
  <div class="effect-template">
    <div class="template-header">效果模板</div>
    <div class="template-list-container">
      <div
        v-for="item in state.template"
        :key="item.name"
        :class="`${item.type}-template-container`"
      >
        <div class="title">{{ item.name }}</div>
        <div class="list-content">
          <div v-for="subItem in item.list" :key="subItem.id" class="item">
            <span class="main-list-title">{{ subItem.name }}</span>
            <div
              :class="[
                `map-template-img`,
                { active: subItem.isDefault || item.name === '当前选中' }
              ]"
            >
              <div class="thumbnail" @click="handleClick(subItem)">
                <img v-if="subItem.picPath" :src="setMinioUrl(subItem.picPath)" alt="" />
                <img v-else class="main-list-img" src="@img/bg/default_content_item.png" alt="" />
                <div :class="`map-template-type map-template-type-${subItem.needRole}`"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, onMounted } from 'vue';
import { setMinioUrl } from '@/config';

const props = defineProps({
  state: {
    type: Object,
    default: () => {}
  }
});

const emits = defineEmits(['handleEffect']);

const handleClick = (val) => {
  const checkedItem = props.state.template[0].list[0];
  if (checkedItem.id !== val.id) emits('handleEffect', val);
};
onMounted(() => {});
</script>

<style lang="scss" scoped>
.effect-template {
  width: 100%;
  height: 100%;
  .template-header {
    height: 40px;
    line-height: 40px;
    color: var(--ft-color-white);
    background: var(--system-linear-color);
  }
  .template-list-container {
    opacity: 0.9;
    height: calc(100% - 40px);
    .title {
      font-size: 16px !important;
      font-weight: 400;
      color: var(--ft-color-white) !important;
      padding: 12px 16px;
      text-align: left;
      border: none;
    }
    .list-content {
      display: flex;
      flex-flow: column;
      width: 100%;
      align-items: center;
      max-height: 100%;
      // max-height: 620px;
      overflow-x: hidden;
      overflow-y: auto;

      .item {
        width: 240px;
        height: 135px;
        z-index: 1;
        cursor: pointer;
        position: relative;
        margin-bottom: 20px;
        box-shadow: 0 0 0 var(--ft-color-black);
        border-radius: 6px;
        &:last-child {
          margin-bottom: 5px;
        }
        .main-list-title {
          position: absolute;
          left: 10px;
          bottom: 10px;
          z-index: 10;
          text-shadow: 0px -1px 3px rgba(0, 0, 0, 0.849);
        }
        .map-template-img {
          width: 240px;
          height: 135px;
          border-radius: 6px;
          border: 1px solid #262626;
          box-sizing: border-box;
          background-color: var(--ft-color-black);
          background-size: 100% 100%;
          background-position: 50%;
          background-repeat: no-repeat;
          display: flex;
          flex-flow: column;
          justify-content: space-between;
          position: relative;
          z-index: 1;
          overflow: hidden;
          .thumbnail {
            height: 100%;
            width: 100%;
            img {
              width: 100%;
              height: 100%;
              border-radius: 6px;
              object-fit: cover;
            }
            &::before {
              content: '';
              width: 100%;
              height: 100%;
              position: absolute;
              top: 0;
              left: 0;
              box-shadow: inset 0 0 16px 16px rgba(61, 64, 76, 0.5);
            }
          }
        }
      }
    }
    .current-template-container .map-template-img.active {
      border: 2px solid var(--system-color);
    }
  }
  .system-template-container {
    height: calc(100% - 290px);
    padding-bottom: 5px;
    box-sizing: border-box;
    .list-content {
      .map-template-img {
        &:hover {
          border: 1px solid var(--system-color);
        }
      }
    }
  }
}
.map-template-type {
  width: 55px;
  height: 20px;
  position: absolute;
  right: 0;
  top: 0px;
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
.map-template-type-free {
  background-image: url('@img/icon/free.png');
}
.map-template-type-vip {
  background-image: url('@img/icon/VIP.png');
}
</style>
