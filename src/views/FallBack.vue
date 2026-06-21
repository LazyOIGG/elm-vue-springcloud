<template>
  <div class="w-full h-full bg-gray-100">
    <!-- 顶部导航栏 -->
    <header class="header-primary">
      <div class="flex-1 flex items-center">
        <el-button
            @click="goBack"
            type="primary"
            :icon="ArrowLeft"
            size="large"
            circle
            class="!p-0 !w-8vw !h-8vw !bg-transparent !border-0 !shadow-none hover:!bg-blue-400"
        />
      </div>
      <div class="flex-1 text-center">
        <h1 class="text-4.5vw text-white font-bold">服务提示</h1>
      </div>
      <div class="flex-1"></div>
    </header>

    <!-- 主要内容区域 -->
    <div class="w-full h-[calc(100%-12vw)] flex flex-col items-center pt-10vw px-6vw">
      <!-- 信息卡片 -->
      <div class="w-full bg-white rounded-3vw shadow-lg p-6vw">
        <!-- 图标 -->
        <div class="flex justify-center mb-5vw">
          <el-icon class="text-20vw text-orange-400">
            <WarningFilled/>
          </el-icon>
        </div>

        <!-- 标题 -->
        <h2 class="text-5vw text-gray-800 font-bold text-center mb-6vw">
          熔断降级处理页面
        </h2>

        <!-- 信息说明 -->
        <div class="mb-6vw">
          <div class="flex items-start mb-4vw">
            <span class="text-primary font-bold mr-2vw">主要功能：</span>
            <span class="text-gray-600">显示当服务器端由于某种原因进行熔断降级处理后的信息</span>
          </div>
          <div class="flex items-start">
            <span class="text-primary font-bold mr-2vw">动作：</span>
            <span class="text-gray-600">点击"返回重试"按钮，继续尝试上一次的请求。</span>
          </div>
        </div>

        <!-- 分割线 -->
        <div class="border-t-1px my-4vw"></div>

        <!-- 操作按钮 -->
        <div class="flex flex-col gap-3vw">
          <el-button
              type="primary"
              size="large"
              @click="retryRequest"
              :loading="retrying"
              class="w-full !h-12vw !text-4vw !font-bold !rounded-3vw"
          >
            <el-icon class="mr-2vw">
              <RefreshRight/>
            </el-icon>
            返回重试
          </el-button>

          <el-button
              size="large"
              @click="goHome"
              class="w-full !h-12vw !text-4vw !font-bold !rounded-3vw !border-gray-300"
          >
            <el-icon class="mr-2vw">
              <HomeFilled/>
            </el-icon>
            返回首页
          </el-button>
        </div>
      </div>

      <!-- 提示信息 -->
      <div class="mt-4vw text-center text-gray-400 text-3vw">
        服务会在稍后自动恢复，请耐心等待
      </div>
    </div>

    <!-- 底部导航栏 -->
    <Footer/>
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import {useRouter, useRoute} from 'vue-router'
import {ArrowLeft, WarningFilled, RefreshRight, HomeFilled} from '@element-plus/icons-vue'
import Footer from '../components/Footer.vue'

const router = useRouter()
const route = useRoute()

// 状态
const retrying = ref(false)

// 返回上一页
const goBack = () => {
  if (window.history.length > 1) {
    router.go(-1)
  } else {
    router.push('/')
  }
}

// 返回重试
const retryRequest = () => {
  retrying.value = true
  setTimeout(() => {
    router.go(-1)
  }, 500)
}

// 返回首页
const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.header-primary {
  @apply w-full h-12vw bg-gradient-to-r from-blue-500 to-blue-600
  flex items-center justify-between px-4vw fixed top-0 left-0 z-1000 shadow-md;
}

/* 隐藏滚动条但保持滚动功能 */
:deep(::-webkit-scrollbar) {
  width: 0;
  background: transparent;
}
</style>
