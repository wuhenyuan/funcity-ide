<template>
  <!-- 精选模板 -->
  <div v-if="!showMore" class="selected-templates">
    <div class="template-header flex flex-justify-between">
      <span class="title fs-18">精选模板</span>
      <span class="subtitle fs-14" @click="showMoreFun">
        <span class="iconfont iconfont-zuoyouduiqi fs-14"></span> 更多模板</span
      >
    </div>
    <div class="template-content">
      <el-carousel height="220px" :autoplay="false">
        <el-carousel-item v-for="item in state.list" :key="item">
          <div class="template-list flex flex-justify-start">
            <div v-for="key in item" :key="key.id" class="main-list">
              <div
                class="main-list__item"
                @mouseover="key._menu = true"
                @mouseout="key._menu = false"
              >
                <img
                  v-if="key.thumbnailUrl"
                  class="main-list-img"
                  :src="setMinioUrl(key.thumbnailUrl)"
                  alt=""
                />
                <img v-else class="main-list-img" src="@img/bg/default_content_item.png" alt="" />
                <div v-show="key._menu" class="content__menu flex-row">
                  <div
                    v-if="state.userTree.includes('预览')"
                    class="content__btn"
                    @click="handleViews(key)"
                  >
                    预览
                  </div>
                  <div
                    v-if="state.userTree.includes('创建')"
                    class="content__btn"
                    @click="handleEdits(key)"
                  >
                    创建
                  </div>
                </div>
              </div>
              <div class="flex main-list-footer">
                <div class="name">{{ key.name }}</div>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
  <!-- 更多模板 -->
  <div v-else :class="`template-content-more  vivify ${showMore ? 'fadeInRight' : 'fadeOutRight'}`">
    <div class="template-header flex flex-justify-between">
      <span class="title fs-18">更多模板</span>
      <div class="subtitle flex flex-align-between">
        <ft-input v-model="state.search" placeholder="请输入关键字搜索"></ft-input>
        <el-button class="search-btn" @click="handleSearch">搜索</el-button>
        <el-button class="callback-btn" @click="showMoreFun">返回</el-button>
      </div>
    </div>
    <div class="template-content">
      <div class="template-list flex flex-justify-start flex-wrap">
        <div v-for="key in state.moreList" :key="key.id" class="main-list">
          <div class="main-list__item" @mouseover="key._menu = true" @mouseout="key._menu = false">
            <img
              v-if="key.thumbnailUrl"
              class="main-list-img"
              :src="setMinioUrl(key.thumbnailUrl)"
              alt=""
            />
            <img v-else class="main-list-img" src="@img/bg/default_content_item.png" alt="" />
            <div v-show="key._menu" class="content__menu flex-row">
              <div
                v-if="state.userTree.includes('预览')"
                class="content__btn"
                @click="handleViews(key)"
              >
                预览
              </div>
              <div
                v-if="state.userTree.includes('创建')"
                class="content__btn"
                @click="handleEdits(key)"
              >
                创建
              </div>
            </div>
          </div>
          <div class="flex main-list-footer">
            <div class="name">{{ key.name }}</div>
          </div>
        </div>
      </div>
    </div>
    <el-pagination
      :page-size="state.page.size"
      :current-page="state.page.current"
      background
      layout="total,prev, pager, next"
      :total="state.page.total"
      class="flex-center"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup>
import { onMounted, reactive, defineEmits, defineProps, ref, watch, nextTick } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { getCityScenesList } from '@/api/display';
import { getCityScenesSend } from '@/api/visual';
import { ElMessage } from 'element-plus';
import { setMinioUrl } from '@/config';
import { roleEquitiesMessage } from '@/option/applicationConfig';
import { openUniqueWindow } from '@/utils/http';

const router = useRouter();
const store = useStore();
const props = defineProps({
  modelValue: { type: Boolean, default: false }
});
const showMore = ref(props.modelValue);
const state = reactive({
  list: [],
  userTree: [],
  currentIndex: 0,
  moreList: [],
  search: '',
  page: {
    size: 20,
    current: 1,
    total: 1
  }
});
const emits = defineEmits(['change', 'update:modelValue']);
// 获取数据
const getList = async (isSearch = true) => {
  const res = await getCityScenesList({
    size: state.page.size,
    current: state.page.current,
    name: state.search
  });
  try {
    const { code, result } = res.data;
    if (code === 200) {
      const { records } = result;
      state.page.total = result.total;
      state.moreList = records;
      if (isSearch) {
        const chunkSize = 5;
        // 精选模板滚动列表仅展示15条数据
        const len = records.length / 5 > 3 ? 15 : records.length;
        for (let i = 0; i < len; i += chunkSize) {
          records[i]._menu = false;
          const chunk = records.slice(i, i + chunkSize);
          state.list.push(chunk);
        }
      }
    }
  } catch {
    ElMessage.error('获取模板数据失败');
  }
};

const handleSearch = () => {
  state.page.current = 1;
  getList(false);
};
const showMoreFun = () => {
  showMore.value = !showMore.value;
  emits('change', emits('update:modelValue', showMore.value));
};

const handleViews = (params) => {
  const url = `${getEnv('VITE_APP_PUBLIC_PATH')}cityView/${params.id}`;
  const winName = `cityView_${params.id}`;
  openUniqueWindow(url, winName);
};
const handleEdits = (params) => {
  const data = {
    username: JSON.parse(localStorage.getItem('userInfo')).userName,
    moduleId: params.id,
    status: false,
    applicationCode: 'City'
  };

  getCityScenesSend(data).then((res) => {
    const { code, result, message } = res.data;
    if (code === 200) {
      router.push({ path: `/cityBuild/${result.id}` });
    } else if (code === 985) {
      roleEquitiesMessage({ msg: message, btn: '立即升级', cancelBtn: '取消' });
    } else {
      ElMessage.warning('获取模板失败！');
    }
  });
};
watch(
  () => store.state.active.userTree,
  (n) => {
    const selectedTemp = n.children.find((item) => item.name === 'templateBox');
    selectedTemp?.children.forEach((item) => {
      state.userTree.push(item.name);
    });
  }
);
onMounted(() => {
  nextTick(() => {
    getList();
    // const selectedTemp = store.state.active.userTree.children.find(
    //   (item) => item.name === 'selectedTemp'
    // );
    // selectedTemp.children.forEach((item) => {
    //   state.userTree.push(item.name);
    // });
  });
});
</script>

<style lang="scss" scoped>
.template-content-more {
  height: 100%;
}
.title {
  font-weight: bold;
}
.subtitle {
  cursor: pointer;
  :deep(.inputBox) {
    margin-right: 20px;
  }
  .search-btn {
    background: var(--system-linear-color);
  }
  .callback-btn {
    background: #232630;
  }
  :deep(.el-button) {
    border-radius: 4px;
    border: none;
    color: var(--ft-color-white);
    padding: 0;
    padding: 0 20px;
    border: 1px solid #393b4a;
    &:hover {
      color: var(--ft-color-white);
    }
  }
}
.title,
.subtitle {
  font-family: Source Han Sans CN-Bold, Source Han Sans CN;
  color: #bfbfbf;
}

.template-content {
  width: 100%;
  box-sizing: border-box;
  padding: 10px 0;
  overflow: auto;
  flex-wrap: wrap;
  align-content: baseline;
  .main-list {
    width: 284px;
    height: 180px;
    // margin: 14px 30px;
    margin-left: 0;
    margin-top: 10px;
    margin-bottom: 10px;
    margin-right: calc((100% - 284px * 5) / 4);
    border-radius: 0 0 6px 6px;
    position: relative;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    flex-direction: column;
    border: none;
    background-color: #292b38;
    overflow: hidden;
    box-sizing: border-box;
    font-family: Source Han Sans CN-Normal, Source Han Sans CN;
    border-width: 1px;
    border: 1px solid #181a24;
    &:nth-child(5n + 5) {
      margin-right: 0;
    }
    .main-list__item {
      position: relative;
      height: calc(100% - 45px);
      overflow: hidden;
      .main-list-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .main-list-footer {
      height: 45px;
      line-height: 45px;
      justify-content: space-between;
      color: #bcc9d4;
      font-size: 14px;
      padding: 0 10px;
      box-sizing: border-box;
      .name {
        max-width: 200px;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
        border: 1px solid transparent;
      }
      .status {
        span {
          padding-left: 6px;
          font-size: 14px;
          &.active {
            color: var(--purple-color);
          }
        }
      }
    }
    &:hover {
      border: 1px solid #4e52f2;
      .main-list-img {
        transition: all 0.3s linear;
        transform: scale(1.1);
      }
    }
  }
  .operation-btns {
    text-align: left;
    margin-bottom: 10px;
    .el-button {
      width: 120px;
      height: 30px;
      line-height: 30px;
      font-size: 14px;
      border-radius: 6px 6px 0 0;
      padding: 0 10px;
      letter-spacing: 2px;
    }
  }
  .el-table {
    .cell {
      color: var(--ft-color-white);
    }
    span[data-status='0'] {
      padding: 5px 10px;
      background: #ff5500;
      border-radius: 6px;
      color: var(--ft-color-white);
      cursor: default;
    }
  }
  .list-item-img {
    width: 60px;
    height: 40px;
  }
}
.content__menu {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
  background: rgba(29, 38, 46, 0.8);
  align-items: center;
  display: flex;
  justify-content: space-around;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -ms-flex-direction: column;
  flex-direction: column;
  .content__btn {
    width: 56px;
    height: 26px;
    line-height: 26px;
    font-size: 12px;
    border: none;
    padding: 0;
    margin: 0 5px;
    border-radius: 4px 4px 4px 4px;
    background-image: linear-gradient(180deg, #8b58e7, #642cff);
    color: var(--ft-color-white);
    cursor: pointer;
  }
  .content__view {
    position: absolute;
    top: 70%;
    span {
      color: var(--ft-color-white);
      margin-right: 10px;
      cursor: pointer;
      position: relative;
    }
  }
}
.template-content-more {
  .template-content {
    height: calc(100% - 70px);
    padding-top: 0;
    .main-list {
      margin-top: 11px;
    }
  }
}
</style>
