<!--
 * @Author: Su
 * @Date: 2024-03-20 14:52:23
 * @LastEditTime: 2024-04-01 14:47:34
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\image.vue
-->
<template>
  <div
    class="ft-card-box"
    :style="{ boxShadow: isAddDialog ? '8px 8px 6.3px rgba(27, 29, 39, 0.2' : '' }"
  >
    <div class="card-box-border" :style="{ padding: props.isAddDialog ? '1px' : '0' }">
      <div
        class="card-content"
        :style="{
          height: name ? `calc(100% - 40px)` : `100%`,
          width: props.isAddDialog ? 'calc(100% - 2px)' : '100%',
          borderRadius: props.isAddDialog ? '4px 4px 0 0' : '0'
        }"
      >
        <img v-if="state.jsonUrl" :src="state.jsonUrl" alt="" />
        <img v-else-if="state.imgUrl" :src="state.imgUrl" alt="" />
        <video v-else-if="state.videoUrl" :src="state.videoUrl" :muted="false" :loop="true"></video>
        <img v-else-if="props.staticUrl" :src="props.staticUrl" alt="" />
        <img v-else class="main-list-img" src="@img/bg/default_content_item.png" alt="" />
        <!-- <img v-else :src="getFileUrl(cardUrl)" alt="" /> -->
        <!-- 是否显示右上角图标 -->
        <div v-if="showTipImg" :class="`tip-img ${state.tipIcon}`"></div>
        <el-tooltip content="复制">
          <div v-if="props.resourceType === 1" class="card-icon icon-copy">
            <span class="iconfont iconfont-copy fs-14" @click.stop="emit('handleCopy')" />
          </div>
        </el-tooltip>
        <el-tooltip content="删除">
          <div v-if="props.resourceType === 1" class="card-icon icon-delete">
            <span class="iconfont iconfont-shanchu1 fs-14" @click.stop="emit('handleDelete')" />
          </div>
        </el-tooltip>
      </div>
      <div v-if="name" class="card-info flex flex-wrap flex-center">
        <el-input
          v-if="state.editableNode"
          ref="inputComp"
          v-model="state.editableNode"
          class="node-label text-overflow"
          size="small"
          @change="handleChangeLabel(state.editableNode)"
          @blur="
            state.editableNode = null;
            state.activeEdit = null;
          "
        />
        <div
          v-else
          class="card-item card-label text-overflow flex"
          @mouseover="state.activeEdit = name"
          @mouseleave="state.activeEdit = null"
        >
          <span class="text-overflow">{{ name }}</span>
          <el-tooltip content="编辑">
            <div
              v-if="state.activeEdit === name && props.resourceType === 1"
              class="iconfont iconfont-bianji"
              @click="showInput(name)"
            />
          </el-tooltip>
        </div>
        <div class="card-item card-time text-overflow">{{ time.split(' ')[0] }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, reactive, watch, defineEmits, ref, nextTick } from 'vue';
import { getFileUrl, getVideoBase64 } from '@/utils/file';
import { getFileType } from '@/utils/util';
import { acceptList } from '@/option/config';
import { getImageFromHdr } from '@/utils/hdrToImage';
import { useStore } from 'vuex';
import modelIcon from '@/assets/images/assets-icon-modal.png';
import { ElMessage } from 'element-plus';

const store = useStore();
const emit = defineEmits(['handleCopy', 'handleDelete']);
const props = defineProps({
  // 资源地址 必选
  url: { type: String, default: '' },
  // 资源名称 可选
  name: { type: String, default: '' },
  fileName: { type: String, default: '' },
  // 资源上传时间 可选 只有name存在时有效
  time: { type: String, default: '' },
  // 资源全部信息 可选
  fullInfo: { type: Object, default: () => {} },
  // 是否显示右上角图标
  showTipImg: { type: Boolean, default: true },
  resourceType: { type: Number },
  chooseID: { type: Number },
  staticUrl: { type: String, default: '' },
  isAddDialog: { type: Boolean, default: false }
});
const inputComp = ref();

const state = reactive({
  acceptInfo: acceptList,
  imgUrl: '',
  videoUrl: '',
  jsonUrl: '',
  tipIcon: '',
  activeId: '',
  activeEdit: '',
  editableNode: ''
});

const handleChangeLabel = (e) => {
  // 禁止事件穿透
  const { event } = window;
  event.stopPropagation();
  if (!e) {
    ElMessage.error('名称不能为空');
  } else {
    emit('handleEdit', { id: state.activeId, name: state.editableNode });
    state.editableNode = null;
  }
};

const showInput = (name) => {
  state.editableNode = name;
  nextTick(() => {
    inputComp.value.focus();
  });
};

const imageMethod = {
  setHdrImage(url) {
    const { hdrToImageMap } = store.state.active;
    // 获取store中存储的hdr转换后的地址
    const target = hdrToImageMap.get(url);
    if (target) {
      state.imgUrl = target;
    } else {
      getImageFromHdr(getFileUrl(url?.key || url)).then((res) => {
        state.imgUrl = res;
        store.commit('updateHdrImageMap', { hdrUrl: url, imageUrl: res });
      });
    }
  },
  setVideoImage(url) {
    const { videoToImageMap } = store.state.active;
    // 获取store中存储的hdr转换后的地址
    const target = videoToImageMap.get(url);
    if (target) {
      state.imgUrl = target;
    } else {
      getVideoBase64(getFileUrl(url?.key || url)).then((res) => {
        state.imgUrl = res;
        store.commit('updateVideoToImageMap', { videoUrl: url, imageUrl: res });
      });
    }
  },
  init(url) {
    // 模型特殊处理
    const imageUrl = url?.type || url;
    state.imgUrl = '';
    state.videoUrl = '';
    state.jsonUrl = '';
    const type = getFileType(url?.key || url);
    if (imageUrl?.match(/(^http:\/\/|^https:\/\/|^\/\/|data:image\/)/)) {
      state.imgUrl = url;
    } else {
      switch (type) {
        case 'png':
        case 'jpg':
        case 'gif':
          state.imgUrl = getFileUrl(url?.key || url);
          break;
        case 'mp4':
        case 'webm':
          imageMethod.setVideoImage(url);
          break;
        case 'hdr':
          imageMethod.setHdrImage(url);
          break;
        case 'geojson':
        case 'json':
          state.jsonUrl = getFileUrl(props.fullInfo.vectorDataPreviewImg);
          break;
        case 'glb':
          state.imgUrl = modelIcon;
          break;
        case 'zip':
          break;
        default:
          break;
      }
    }
  },
  getTipInfo(res) {
    let iconName = '';
    const type = getFileType(res);
    switch (type) {
      case 'png':
      case 'jpg':
      case 'gif':
        iconName = 'picture-icon';
        break;
      case 'mp4':
      case 'webm':
        iconName = 'video-icon';
        break;
      case 'hdr':
        iconName = 'iconfont iconfont-hdr';
        break;
      case 'geojson':
      case 'json':
        iconName = 'json-icon';
        break;
      case 'glb':
      case 'gltf':
      case 'ply':
      case 'splat':
        iconName = 'model-icon';
        break;
      case 'zip':
        iconName = 'zip-icon';
        break;
      default:
        break;
    }
    return iconName;
  }
};

watch(
  () => props.url,
  (n) => {
    imageMethod.init(n);
    if (props.name)
      state.tipIcon = imageMethod.getTipInfo(props.fileName || (props.url.type ?? props.url));
  },
  {
    immediate: true
  }
);

watch(
  () => props.chooseID,
  (n) => {
    state.activeId = n;
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.ft-card-box {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  .card-box-border {
    background: var(--ft-color-white);
    width: 100%;
    height: 100%;
    background: linear-gradient(rgba(220, 225, 255, 0.15), rgba(220, 225, 255, 0.4));
    padding: 1px;
    box-sizing: border-box;
  }
  img,
  video {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .card-content {
    height: calc(100% - 42px);
    width: calc(100% - 2px);
    border-radius: 4px 4px 0 0;
    background: #292b38;
    width: 100% !important;
  }
  .card-info {
    color: var(--font-color);
    text-align: left;
    font-size: 12px;
    width: calc(100% - 2px);
    height: 40px;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: absolute;
    bottom: 1px;
    background: #1d262e
      radial-gradient(circle at 50% 100%, rgba(214, 134, 255, 8%), rgba(214, 134, 255, 0));
    border-radius: 0 0 4px 4px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    padding: 0 10px;
    .card-item {
      flex: 1 0 100%;
    }
  }
}
.tip-img {
  position: absolute;
  left: 5px;
  top: 5px;
  width: 20px;
  height: 20px;
  z-index: 5;
  font-size: 20px;
  background-size: contain;
  &.iconfont {
    background: var(--system-linear-color);
    background-clip: text;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
  }
}
.card-icon {
  width: 22px;
  height: 22px;
  margin-left: 4px;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 5px;
  .iconfont {
    color: #bcc9d4;
  }
}
.icon-copy {
  right: 30px;
}
.icon-delete {
  right: 5px;
}
.card-icon:hover {
  background-color: #404347;
}
.card-label {
  justify-content: space-between;
}
</style>
