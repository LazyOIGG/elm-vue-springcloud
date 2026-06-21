<template>
  <div class="w-full h-full bg-gray-100">
    <!-- 头部 -->
    <header class="header-primary">
      <div class="flex-1 flex items-center">
        <el-button
          @click="router.back()"
          type="primary"
          :icon="ArrowLeft"
          size="large"
          circle
          class="!p-0 !w-8vw !h-8vw !bg-transparent !border-0 !shadow-none hover:!bg-blue-400"
        />
      </div>
      <div class="flex-1 text-center">
        <h1 class="text-4.5vw text-white font-bold">我的订单</h1>
      </div>
      <div class="flex-1"></div>
    </header>

    <!-- 订单列表 -->
    <div class="w-full mt-12vw px-3vw pb-16vw">
      <!-- 未支付订单 -->
      <div v-if="unpaidOrders.length > 0" class="mb-6vw">
        <div class="flex items-center mb-3vw">
          <el-icon class="text-orange-500 mr-2vw"><Clock /></el-icon>
          <h3 class="text-4vw font-bold text-gray-800">待支付订单</h3>
          <span class="ml-2vw px-2vw py-0.5vw bg-orange-100 text-orange-600 text-2.5vw rounded-full">
            {{ unpaidOrders.length }}
          </span>
        </div>

        <div class="space-y-3vw">
          <div
            v-for="item in unpaidOrders"
            :key="item.orderId"
            class="bg-white rounded-2vw shadow-sm border border-gray-100 overflow-hidden"
          >
            <!-- 订单头部 -->
            <div class="p-3vw border-b border-gray-200">
              <div class="flex justify-between items-center mb-2vw">
                <div class="flex items-center">
                  <el-icon class="text-blue-500 mr-2vw"><Shop /></el-icon>
                  <span class="text-4vw font-bold text-gray-800">{{ item.business?.businessName }}</span>
                </div>
                <el-button
                  @click="goToPayment(item.orderId)"
                  type="primary"
                  size="small"
                  class="!px-3vw !py-1.5vw !text-3vw !rounded-2vw"
                >
                  去支付
                </el-button>
              </div>
              <div class="flex justify-between text-3.2vw text-gray-600">
                <span>订单号: {{ item.orderId }}</span>
                <span class="text-orange-500 font-bold">¥{{ item.orderTotal }}</span>
              </div>
            </div>

            <!-- 订单明细 -->
            <div v-show="item.isShowDetailet" class="p-3vw bg-gray-50">
              <!-- 商品列表 -->
              <div class="mb-3vw">
                <div class="text-3vw text-gray-500 mb-2vw">商品明细</div>
                <div
                  v-for="odItem in item.list"
                  :key="odItem.food?.foodId || odItem.foodId"
                  class="flex items-center py-2vw border-b border-gray-200 last:border-0"
                >
                  <!-- 商品图片 -->
                  <img
                    :src="odItem.food?.foodImg || 'https://via.placeholder.com/80x80/F3F4F6/6B7280?text=Food'"
                    class="w-14vw h-14vw rounded-2vw object-cover flex-shrink-0 mr-2vw"
                    @error="(e) => e.target.src = 'https://via.placeholder.com/80x80/F3F4F6/6B7280?text=Food'"
                  />
                  <!-- 商品信息 -->
                  <div class="flex-1 min-w-0">
                    <p class="text-3.5vw text-gray-800 font-medium truncate">{{ odItem.food?.foodName }}</p>
                    <p class="text-2.8vw text-gray-500 mt-0.5vw">单价: ¥{{ (odItem.food?.foodPrice || 0).toFixed(2) }}</p>
                    <p class="text-2.8vw text-gray-500">数量: {{ odItem.quantity }}</p>
                  </div>
                  <!-- 小计 -->
                  <div class="flex-shrink-0 text-right">
                    <p class="text-3.5vw text-orange-500 font-bold">¥{{ ((odItem.food?.foodPrice || 0) * odItem.quantity).toFixed(2) }}</p>
                  </div>
                </div>
              </div>

              <!-- 费用汇总 -->
              <div class="bg-white rounded-2vw p-3vw">
                <div class="flex justify-between items-center py-1.5vw">
                  <span class="text-3.2vw text-gray-600">商品小计</span>
                  <span class="text-3.2vw text-gray-800">¥{{ calculateFoodTotal(item.list).toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center py-1.5vw">
                  <span class="text-3.2vw text-gray-600">配送费</span>
                  <span class="text-3.2vw text-gray-800">¥{{ (item.business?.deliveryPrice || 0).toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center py-2vw border-t border-gray-200 mt-1vw">
                  <span class="text-3.5vw text-gray-800 font-bold">订单总价</span>
                  <span class="text-4vw text-orange-500 font-bold">¥{{ (item.orderTotal || 0).toFixed(2) }}</span>
                </div>
              </div>

              <!-- 订单信息 -->
              <div class="mt-3vw bg-white rounded-2vw p-3vw">
                <div class="text-3vw text-gray-500 mb-2vw">订单信息</div>
                <div class="space-y-1.5vw">
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">订单编号</span>
                    <span class="text-3vw text-gray-800">{{ item.orderId }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">下单时间</span>
                    <span class="text-3vw text-gray-800">{{ item.orderDate || '暂无' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">商家名称</span>
                    <span class="text-3vw text-gray-800">{{ item.business?.businessName }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 展开/收起按钮 -->
            <div
              @click="toggleDetail(item)"
              class="flex justify-center items-center py-2vw bg-gray-50 border-t border-gray-200 cursor-pointer"
            >
              <el-icon class="text-gray-500" :class="{ 'rotate-180': item.isShowDetailet }">
                <ArrowDown />
              </el-icon>
              <span class="ml-1vw text-3vw text-gray-500">{{ item.isShowDetailet ? '收起明细' : '查看明细' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 已支付订单 -->
      <div v-if="paidOrders.length > 0">
        <div class="flex items-center mb-3vw">
          <el-icon class="text-green-500 mr-2vw"><CircleCheck /></el-icon>
          <h3 class="text-4vw font-bold text-gray-800">已完成订单</h3>
          <span class="ml-2vw px-2vw py-0.5vw bg-green-100 text-green-600 text-2.5vw rounded-full">
            {{ paidOrders.length }}
          </span>
        </div>

        <div class="space-y-3vw">
          <div
            v-for="item in paidOrders"
            :key="item.orderId"
            class="bg-white rounded-2vw shadow-sm border border-gray-100 overflow-hidden"
          >
            <!-- 订单头部 -->
            <div class="p-3vw border-b border-gray-200">
              <div class="flex justify-between items-center mb-2vw">
                <div class="flex items-center">
                  <el-icon class="text-green-500 mr-2vw"><Shop /></el-icon>
                  <span class="text-4vw font-bold text-gray-800">{{ item.business?.businessName || '商家加载中...' }}</span>
                </div>
                <span class="px-2vw py-0.5vw bg-green-100 text-green-600 text-2.8vw rounded-full">
                  已支付
                </span>
              </div>
              <div class="flex justify-between text-3.2vw text-gray-600">
                <span>订单号: {{ item.orderId }}</span>
                <span class="text-green-500 font-bold">¥{{ item.orderTotal }}</span>
              </div>
            </div>

            <!-- 订单明细 -->
            <div v-show="item.isShowDetailet" class="p-3vw bg-gray-50">
              <!-- 商品列表 -->
              <div class="mb-3vw">
                <div class="text-3vw text-gray-500 mb-2vw">商品明细</div>
                <div
                  v-for="odItem in item.list"
                  :key="odItem.food?.foodId || odItem.foodId"
                  class="flex items-center py-2vw border-b border-gray-200 last:border-0"
                >
                  <!-- 商品图片 -->
                  <img
                    :src="odItem.food?.foodImg || 'https://via.placeholder.com/80x80/F3F4F6/6B7280?text=Food'"
                    class="w-14vw h-14vw rounded-2vw object-cover flex-shrink-0 mr-2vw"
                    @error="(e) => e.target.src = 'https://via.placeholder.com/80x80/F3F4F6/6B7280?text=Food'"
                  />
                  <!-- 商品信息 -->
                  <div class="flex-1 min-w-0">
                    <p class="text-3.5vw text-gray-800 font-medium truncate">{{ odItem.food?.foodName }}</p>
                    <p class="text-2.8vw text-gray-500 mt-0.5vw">单价: ¥{{ (odItem.food?.foodPrice || 0).toFixed(2) }}</p>
                    <p class="text-2.8vw text-gray-500">数量: {{ odItem.quantity }}</p>
                  </div>
                  <!-- 小计 -->
                  <div class="flex-shrink-0 text-right">
                    <p class="text-3.5vw text-orange-500 font-bold">¥{{ ((odItem.food?.foodPrice || 0) * odItem.quantity).toFixed(2) }}</p>
                  </div>
                </div>
              </div>

              <!-- 费用汇总 -->
              <div class="bg-white rounded-2vw p-3vw">
                <div class="flex justify-between items-center py-1.5vw">
                  <span class="text-3.2vw text-gray-600">商品小计</span>
                  <span class="text-3.2vw text-gray-800">¥{{ calculateFoodTotal(item.list).toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center py-1.5vw">
                  <span class="text-3.2vw text-gray-600">配送费</span>
                  <span class="text-3.2vw text-gray-800">¥{{ (item.business?.deliveryPrice || 0).toFixed(2) }}</span>
                </div>
                <div class="flex justify-between items-center py-2vw border-t border-gray-200 mt-1vw">
                  <span class="text-3.5vw text-gray-800 font-bold">订单总价</span>
                  <span class="text-4vw text-orange-500 font-bold">¥{{ (item.orderTotal || 0).toFixed(2) }}</span>
                </div>
              </div>

              <!-- 订单信息 -->
              <div class="mt-3vw bg-white rounded-2vw p-3vw">
                <div class="text-3vw text-gray-500 mb-2vw">订单信息</div>
                <div class="space-y-1.5vw">
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">订单编号</span>
                    <span class="text-3vw text-gray-800">{{ item.orderId }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">下单时间</span>
                    <span class="text-3vw text-gray-800">{{ item.orderDate || '暂无' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">商家名称</span>
                    <span class="text-3vw text-gray-800">{{ item.business?.businessName }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-3vw text-gray-600">支付时间</span>
                    <span class="text-3vw text-gray-800">{{ item.orderDate || '暂无' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 展开/收起按钮 -->
            <div
              @click="toggleDetail(item)"
              class="flex justify-center items-center py-2vw bg-gray-50 border-t border-gray-200 cursor-pointer"
            >
              <el-icon class="text-gray-500" :class="{ 'rotate-180': item.isShowDetailet }">
                <ArrowDown />
              </el-icon>
              <span class="ml-1vw text-3vw text-gray-500">{{ item.isShowDetailet ? '收起明细' : '查看明细' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="orderArr.length === 0" class="text-center py-20vw">
        <el-icon size="20vw" color="#909399">
          <Document />
        </el-icon>
        <p class="text-4vw text-gray-500 mt-4vw">暂无订单</p>
      </div>
    </div>

    <!-- 底部菜单 -->
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft,
  Shop,
  Clock,
  CircleCheck,
  ArrowDown,
  Document
} from '@element-plus/icons-vue'
import {orderApi} from '@/api'
import Footer from '../components/Footer.vue'

const router = useRouter()
const orderArr = ref([])

// SessionStorage 方法
const getSessionStorage = (key) => {
  const item = sessionStorage.getItem(key)
  return item ? JSON.parse(item) : null
}

// 计算属性：未支付订单
const unpaidOrders = computed(() => {
  return orderArr.value.filter(item => item.orderState === 0)
})

// 计算属性：已支付订单
const paidOrders = computed(() => {
  return orderArr.value.filter(item => item.orderState === 1)
})

// 计算商品小计
const calculateFoodTotal = (list) => {
  if (!list || !Array.isArray(list)) return 0
  return list.reduce((total, item) => {
    const price = item.food?.foodPrice || item.foodPrice || 0
    const quantity = item.quantity || 0
    return total + price * quantity
  }, 0)
}

// 获取订单列表
const fetchOrders = async () => {
  const user = getSessionStorage('user')
  if (!user) return

  try {
    // 使用封装好的 API，发送纯字符串而不是对象
    const response = await orderApi.listByUserId(user.userId)
    const result = response.map(order => ({
      ...order,
      isShowDetailet: false
    }))
    orderArr.value = result
  } catch (error) {
    ElMessage.error('获取订单列表失败')
  }
}

// 切换订单明细显示
const toggleDetail = (order) => {
  order.isShowDetailet = !order.isShowDetailet
}

// 跳转到支付页面
const goToPayment = (orderId) => {
  router.push({
    path: '/payment',
    query: { orderId }
  })
}

onMounted(() => {
  fetchOrders()
})
</script>

<style scoped>
.header-primary {
  @apply w-full h-12vw bg-gradient-to-r from-blue-500 to-blue-600
         flex items-center justify-between px-4vw fixed top-0 left-0 z-1000 shadow-md;
}

.rotate-180 {
  transform: rotate(180deg);
  transition: transform 0.3s ease;
}
</style>