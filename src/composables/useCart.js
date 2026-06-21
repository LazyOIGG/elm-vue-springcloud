/**
 * 购物车组合式函数
 * 封装购物车相关的业务逻辑
 */
import { ref, computed } from 'vue'
import { cartApi } from '@/api'
import { getSession } from '@/utils/storage'
import { ElMessage } from 'element-plus'

/**
 * 购物车逻辑
 * @param {Ref<number>} businessId - 商家ID
 * @returns {Object} 购物车相关的方法和状态
 */
export function useCart(businessId) {
  // 当前用户
  const user = ref(getSession('user'))

  // 食品列表（包含数量信息）
  const foodArr = ref([])

  // 加载状态
  const loading = ref(false)

  // 配送费
  const deliveryPrice = ref(0)

  // 计算属性：食品总价（不含配送费）
  const foodTotalPrice = computed(() => {
    return foodArr.value.reduce((total, item) => {
      return total + (item.foodPrice || 0) * (item.quantity || 0)
    }, 0)
  })

  // 计算属性：总数量
  const totalQuantity = computed(() => {
    return foodArr.value.reduce((quantity, item) => {
      return quantity + (item.quantity || 0)
    }, 0)
  })

  // 计算属性：含配送费的总价
  const totalSettle = computed(() => {
    return (foodTotalPrice.value || 0) + (deliveryPrice.value || 0)
  })

  /**
   * 加载购物车数据，同步食品列表的数量
   */
  const loadCart = async () => {
    if (!user.value?.userId || !businessId.value) return

    try {
      const cartArr = await cartApi.list({
        businessId: businessId.value,
        userId: user.value.userId
      })

      // 同步购物车数量到食品列表
      foodArr.value.forEach(foodItem => {
        foodItem.quantity = 0
        cartArr.forEach(cartItem => {
          if (cartItem.foodId === foodItem.foodId) {
            foodItem.quantity = cartItem.quantity || 0
          }
        })
      })
    } catch (error) {
      console.error('获取购物车失败:', error)
    }
  }

  /**
   * 添加商品到购物车
   * @param {Object} foodItem - 食品对象
   * @returns {Promise<boolean>} 操作是否成功
   */
  const addToCart = async (foodItem) => {
    if (!user.value?.userId) {
      ElMessage.warning('请先登录')
      return false
    }

    try {
      if (foodItem.quantity === 0) {
        // 首次添加
        await cartApi.save({
          businessId: businessId.value,
          userId: user.value.userId,
          foodId: foodItem.foodId
        })
        foodItem.quantity = 1
      } else {
        // 增加数量
        await cartApi.update({
          businessId: businessId.value,
          userId: user.value.userId,
          foodId: foodItem.foodId,
          quantity: foodItem.quantity + 1
        })
        foodItem.quantity += 1
      }
      return true
    } catch (error) {
      ElMessage.error('操作失败，请重试')
      return false
    }
  }

  /**
   * 从购物车移除商品
   * @param {Object} foodItem - 食品对象
   * @returns {Promise<boolean>} 操作是否成功
   */
  const removeFromCart = async (foodItem) => {
    if (!user.value?.userId) return false

    try {
      if (foodItem.quantity > 1) {
        // 减少数量
        await cartApi.update({
          businessId: businessId.value,
          userId: user.value.userId,
          foodId: foodItem.foodId,
          quantity: foodItem.quantity - 1
        })
        foodItem.quantity -= 1
      } else {
        // 移除商品
        await cartApi.remove({
          businessId: businessId.value,
          userId: user.value.userId,
          foodId: foodItem.foodId
        })
        foodItem.quantity = 0
      }
      return true
    } catch (error) {
      ElMessage.error('操作失败，请重试')
      return false
    }
  }

  /**
   * 清空当前商家的购物车（用于下单后）
   */
  const clearCart = () => {
    foodArr.value.forEach(item => {
      item.quantity = 0
    })
  }

  /**
   * 检查是否已登录，未登录则跳转
   * @returns {boolean} 是否已登录
   */
  const checkLogin = () => {
    if (!user.value?.userId) {
      ElMessage.warning('请先登录')
      return false
    }
    return true
  }

  return {
    // 状态
    user,
    foodArr,
    loading,
    deliveryPrice,

    // 计算属性
    foodTotalPrice,
    totalQuantity,
    totalSettle,

    // 方法
    loadCart,
    addToCart,
    removeFromCart,
    clearCart,
    checkLogin
  }
}
