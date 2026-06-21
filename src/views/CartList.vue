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
        <h1 class="text-4.5vw text-white font-bold">购物车</h1>
      </div>
      <div class="flex-1"></div>
    </header>

    <!-- 购物车内容 -->
    <div class="w-full mt-12vw px-3vw pb-30vw">
      <!-- 未登录状态 -->
      <div v-if="!user" class="mt-10vw text-center">
        <el-icon size="20vw" color="#909399">
          <User />
        </el-icon>
        <p class="text-4vw text-gray-500 mt-4vw">请先登录</p>
        <el-button type="primary" @click="router.push('/login')" class="mt-4vw">
          去登录
        </el-button>
      </div>

      <!-- 购物车为空 -->
      <div v-else-if="cartGroups.length === 0" class="mt-10vw text-center">
        <el-icon size="20vw" color="#909399">
          <ShoppingCart />
        </el-icon>
        <p class="text-4vw text-gray-500 mt-4vw">购物车是空的</p>
        <el-button type="primary" @click="router.push('/discover')" class="mt-4vw">
          去选购
        </el-button>
      </div>

      <!-- 购物车列表 -->
      <div v-else>
        <!-- 全选 -->
        <div class="bg-white rounded-2vw p-3vw mb-3vw flex items-center justify-between">
          <div class="flex items-center">
            <el-checkbox v-model="selectAll" @change="handleSelectAll">全选</el-checkbox>
            <span class="text-3.5vw text-gray-600 ml-2vw">已选 {{ selectedCount }} 件商品</span>
          </div>
          <el-button
            type="danger"
            size="small"
            :disabled="selectedCount === 0"
            @click="clearSelected"
          >
            清空选中
          </el-button>
        </div>

        <!-- 按商家分组显示 -->
        <div
          v-for="group in cartGroups"
          :key="group.businessId"
          class="bg-white rounded-2vw shadow-sm mb-3vw overflow-hidden"
        >
          <!-- 商家头部 -->
          <div class="p-3vw border-b border-gray-200 flex items-center">
            <el-checkbox
              v-model="group.selected"
              @change="handleGroupSelect(group)"
            />
            <el-icon class="text-blue-500 ml-2vw mr-2vw"><Shop /></el-icon>
            <span class="text-4vw font-bold text-gray-800">{{ group.businessName }}</span>
          </div>

          <!-- 商品列表 -->
          <div class="divide-y divide-gray-100">
            <div
              v-for="item in group.items"
              :key="item.cartId"
              class="p-3vw flex items-center"
            >
              <!-- 选择框 -->
              <el-checkbox v-model="item.selected" @change="handleItemSelect" />

              <!-- 商品图片 -->
              <img
                :src="item.foodImg || 'https://via.placeholder.com/80x80/F3F4F6/6B7280?text=Food'"
                class="w-16vw h-16vw rounded-2vw object-cover ml-2vw mr-3vw"
                @error="(e) => e.target.src = 'https://via.placeholder.com/80x80/F3F4F6/6B7280?text=Food'"
              />

              <!-- 商品信息 -->
              <div class="flex-1 min-w-0">
                <p class="text-3.8vw text-gray-800 font-medium truncate">{{ item.foodName }}</p>
                <p class="text-3.2vw text-orange-500 font-bold mt-1vw">¥{{ (item.foodPrice || 0).toFixed(2) }}</p>
              </div>

              <!-- 数量控制 -->
              <div class="flex items-center">
                <el-button
                  :icon="Minus"
                  circle
                  size="small"
                  @click="decreaseQuantity(item)"
                />
                <span class="text-3.5vw font-bold mx-2vw min-w-6vw text-center">{{ item.quantity }}</span>
                <el-button
                  :icon="Plus"
                  circle
                  size="small"
                  type="primary"
                  @click="increaseQuantity(item)"
                />
              </div>
            </div>
          </div>

          <!-- 商家小计 -->
          <div class="p-3vw bg-gray-50 border-t border-gray-200 flex justify-between items-center">
            <span class="text-3.2vw text-gray-600">
              配送费: ¥{{ (group.deliveryPrice || 0).toFixed(2) }}
            </span>
            <span class="text-3.5vw text-gray-800 font-bold">
              小计: ¥{{ calculateGroupTotal(group).toFixed(2) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部结算栏 -->
    <div v-if="cartGroups.length > 0" class="fixed bottom-14vw left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-1000">
      <div class="flex items-center justify-between px-4vw py-3vw">
        <div>
          <p class="text-3.5vw text-gray-500">合计</p>
          <p class="text-5vw text-orange-500 font-bold">¥{{ totalAmount.toFixed(2) }}</p>
        </div>
        <el-button
          type="primary"
          size="large"
          :disabled="selectedCount === 0 || isSubmitting"
          @click="submitOrders"
          class="!h-12vw !text-4vw !font-bold !rounded-2vw !px-6vw"
        >
          {{ isSubmitting ? '提交中...' : `结算(${selectedCount})` }}
        </el-button>
      </div>
    </div>

    <!-- 底部菜单 -->
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ArrowLeft,
  User,
  Shop,
  ShoppingCart,
  Minus,
  Plus
} from '@element-plus/icons-vue'
import { cartApi, businessApi, orderApi } from '@/api'
import { getSession, getLocal } from '@/utils/storage'
import Footer from '../components/Footer.vue'

const router = useRouter()
const user = ref(null)
const cartGroups = ref([])
const isSubmitting = ref(false)
const selectAll = ref(false)

// 计算选中数量
const selectedCount = computed(() => {
  return cartGroups.value.reduce((total, group) => {
    return total + group.items.filter(item => item.selected).length
  }, 0)
})

// 计算总金额
const totalAmount = computed(() => {
  return cartGroups.value.reduce((total, group) => {
    const groupTotal = group.items
      .filter(item => item.selected)
      .reduce((sum, item) => sum + (item.foodPrice || 0) * item.quantity, 0)
    const hasSelectedItems = group.items.some(item => item.selected)
    return total + groupTotal + (hasSelectedItems ? (group.deliveryPrice || 0) : 0)
  }, 0)
})

// 计算商家小计
const calculateGroupTotal = (group) => {
  const foodTotal = group.items
    .filter(item => item.selected)
    .reduce((sum, item) => sum + (item.foodPrice || 0) * item.quantity, 0)
  const hasSelectedItems = group.items.some(item => item.selected)
  return foodTotal + (hasSelectedItems ? (group.deliveryPrice || 0) : 0)
}

// 加载购物车数据
const loadCart = async () => {
  if (!user.value) return

  try {
    // 获取所有购物车数据
    const cartArr = await cartApi.list({ userId: user.value.userId })

    if (!cartArr || cartArr.length === 0) {
      cartGroups.value = []
      return
    }

    // 按商家分组
    const groupMap = new Map()
    for (const cartItem of cartArr) {
      if (!groupMap.has(cartItem.businessId)) {
        groupMap.set(cartItem.businessId, {
          businessId: cartItem.businessId,
          items: []
        })
      }
      groupMap.get(cartItem.businessId).items.push({
        ...cartItem,
        selected: true
      })
    }

    // 获取每个商家的信息和食品信息
    const groups = []
    for (const [businessId, group] of groupMap) {
      try {
        const business = await businessApi.getById(businessId)
        const foodList = await businessApi.listFoodByBusinessId(businessId)

        // 匹配食品信息
        const itemsWithFood = group.items.map(cartItem => {
          const food = foodList.find(f => f.foodId === cartItem.foodId) || {}
          return {
            ...cartItem,
            foodName: food.foodName || '未知商品',
            foodPrice: food.foodPrice || 0,
            foodImg: food.foodImg || ''
          }
        })

        groups.push({
          businessId,
          businessName: business?.businessName || '商家加载中...',
          deliveryPrice: business?.deliveryPrice || 0,
          selected: true,
          items: itemsWithFood
        })
      } catch (error) {
        console.error(`获取商家 ${businessId} 信息失败:`, error)
      }
    }

    cartGroups.value = groups
  } catch (error) {
    console.error('获取购物车失败:', error)
    ElMessage.error('获取购物车失败')
  }
}

// 全选/取消全选
const handleSelectAll = (val) => {
  cartGroups.value.forEach(group => {
    group.selected = val
    group.items.forEach(item => {
      item.selected = val
    })
  })
}

// 商家组选择
const handleGroupSelect = (group) => {
  group.items.forEach(item => {
    item.selected = group.selected
  })
  updateSelectAll()
}

// 单个商品选择
const handleItemSelect = () => {
  cartGroups.value.forEach(group => {
    group.selected = group.items.every(item => item.selected)
  })
  updateSelectAll()
}

// 更新全选状态
const updateSelectAll = () => {
  selectAll.value = cartGroups.value.every(group =>
    group.items.every(item => item.selected)
  )
}

// 增加数量
const increaseQuantity = async (item) => {
  try {
    await cartApi.update({
      userId: user.value.userId,
      businessId: item.businessId,
      foodId: item.foodId,
      quantity: item.quantity + 1
    })
    item.quantity += 1
  } catch (error) {
    ElMessage.error('更新失败')
  }
}

// 减少数量
const decreaseQuantity = async (item) => {
  try {
    if (item.quantity > 1) {
      await cartApi.update({
        userId: user.value.userId,
        businessId: item.businessId,
        foodId: item.foodId,
        quantity: item.quantity - 1
      })
      item.quantity -= 1
    } else {
      await cartApi.remove({
        userId: user.value.userId,
        businessId: item.businessId,
        foodId: item.foodId
      })
      // 从列表中移除
      removeCartItem(item)
    }
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

// 移除购物车商品
const removeCartItem = (item) => {
  cartGroups.value.forEach(group => {
    const index = group.items.findIndex(i => i.cartId === item.cartId)
    if (index !== -1) {
      group.items.splice(index, 1)
    }
  })
  // 移除空的商家组
  cartGroups.value = cartGroups.value.filter(group => group.items.length > 0)
}

// 清空选中的商品
const clearSelected = async () => {
  try {
    await ElMessageBox.confirm('确定清空选中的商品吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    const promises = []
    cartGroups.value.forEach(group => {
      group.items.filter(item => item.selected).forEach(item => {
        promises.push(
          cartApi.remove({
            userId: user.value.userId,
            businessId: item.businessId,
            foodId: item.foodId
          })
        )
      })
    })

    await Promise.all(promises)
    ElMessage.success('清空成功')
    await loadCart()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('清空失败')
    }
  }
}

// 提交订单
const submitOrders = async () => {
  // 获取收货地址
  const address = getLocal(`${user.value.userId}_selected_address`) || getLocal(user.value.userId)
  if (!address) {
    ElMessage.warning('请先选择收货地址')
    router.push('/userAddress')
    return
  }

  // 构建订单列表
  const ordersList = []
  cartGroups.value.forEach(group => {
    const selectedItems = group.items.filter(item => item.selected)
    if (selectedItems.length === 0) return

    const orderDetails = selectedItems.map(item => ({
      foodId: item.foodId,
      quantity: item.quantity
    }))

    const foodTotal = selectedItems.reduce((sum, item) => sum + (item.foodPrice || 0) * item.quantity, 0)

    ordersList.push({
      userId: user.value.userId,
      businessId: group.businessId,
      daId: address.daId,
      orderTotal: foodTotal + (group.deliveryPrice || 0),
      list: orderDetails
    })
  })

  if (ordersList.length === 0) {
    ElMessage.warning('请选择要结算的商品')
    return
  }

  try {
    await ElMessageBox.confirm(
      `确定创建 ${ordersList.length} 个订单吗？总计 ¥${totalAmount.value.toFixed(2)}`,
      '确认下单',
      {
        confirmButtonText: '确定下单',
        cancelButtonText: '取消',
        type: 'info'
      }
    )

    isSubmitting.value = true

    // 批量创建订单
    const orderIds = await orderApi.createBatch(ordersList)

    if (orderIds && orderIds.length > 0) {
      // 清空已下单的购物车
      const clearPromises = ordersList.map(order =>
        cartApi.clear({
          userId: user.value.userId,
          businessId: order.businessId
        })
      )
      await Promise.all(clearPromises)

      ElMessage.success(`成功创建 ${orderIds.length} 个订单`)
      router.push('/orderList')
    } else {
      ElMessage.error('创建订单失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('创建订单失败，请稍后重试')
    }
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  user.value = getSession('user')
  if (user.value) {
    loadCart()
  }
})
</script>

<style scoped>
.header-primary {
  @apply w-full h-12vw bg-gradient-to-r from-blue-500 to-blue-600
         flex items-center justify-between px-4vw fixed top-0 left-0 z-1000 shadow-md;
}
</style>
