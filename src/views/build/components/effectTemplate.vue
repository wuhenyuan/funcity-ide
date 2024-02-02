<template>
  <!-- 效果模板 -->
  <div class="effect-template">
    <div class="template-header">效果模板</div>
    <div class="template-list-container">
      <div
        :class="`${item.type}-template-container`"
        v-for="item in state.template"
        :key="item.name"
      >
        <div class="title">{{ item.name }}</div>
        <div class="list-content">
          <div class="item" v-for="subItem in item.list" :key="subItem.id">
            <span>{{ subItem.name }}</span>
            <div :class="[`map-template-img`, { active: subItem.isDefault }]">
              <div class="thumbnail" @click="handleClick(subItem)">
                <img v-if="subItem.picPath" :src="setMinioUrl(subItem.picPath)" alt="" />
                <img class="main-list-img" v-else src="@img/bg/default_content_item.png" alt="" />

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

defineProps({
  state: {
    type: Object,
    default: () => {}
  }
});

const emits = defineEmits(['handleEffect']);

// const state = reactive({
//   template: [
//     {
//       name: '当前选中',
//       type: 'current',
//       list: [{ name: 'style1', picPath: 'style1/thumbnail.jpg' }]
//     },
//     {
//       name: '模板库',
//       type: 'system',
//       list: [
//         {
//           code: 1,
//           name: 'style1',
//           picPath: 'style1/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: true,
//           needRole: 'free'
//         },
//         {
//           code: 2,
//           name: 'style2',
//           picPath: 'style2/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 3,
//           name: 'style3',
//           picPath: 'style3/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 4,
//           name: 'style4',
//           picPath: 'style4/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 5,
//           name: 'style5',
//           picPath: 'style5/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 6,
//           name: 'style6',
//           picPath: 'style6/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 7,
//           name: 'style7',
//           picPath: 'style7/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 8,
//           name: 'style8',
//           picPath: 'style8/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         },
//         {
//           code: 9,
//           name: 'style9',
//           picPath: 'style9/thumbnail.jpg',
//           isPersonal: 0,
//           isDefault: false,
//           needRole: 'free'
//         }
//       ]
//     }
//   ]
// });
const handleClick = (val) => {
  emits('handleEffect', val);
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
    color: var(--white-color);
    background: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
  }
  .template-list-container {
    opacity: 0.9;
    height: calc(100% - 40px);
    .title {
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC, sans-serif;
      font-weight: 400;
      color: #fff;
      padding: 12px 16px;
    }
    .list-content {
      display: flex;
      flex-flow: column;
      width: 100%;
      align-items: center;
      // max-height: calc(100% - 46px);
      max-height: 620px;
      overflow-x: hidden;
      overflow-y: auto;
      padding: 0 19px 0 20px;
      .item {
        height: 135px;
        margin-bottom: 20px;
        z-index: 1;
        cursor: pointer;
        .map-template-img {
          width: 240px;
          height: 135px;
          border-radius: 6px;
          border: 1px solid #262626;
          background-color: #000;
          background-size: 100% 100%;
          background-position: 50%;
          background-repeat: no-repeat;
          display: flex;
          flex-flow: column;
          justify-content: space-between;
          position: relative;
          z-index: 1;
          &:hover {
          }
          .thumbnail {
            height: 100%;
            width: 100%;
            border-radius: 6px;
            img {
              width: 100%;
              height: 100%;
            }
          }
        }
      }
    }
    .current-template-container .map-template-img.active {
      border: 2px solid var(--system-color);
    }
  }
}
</style>
