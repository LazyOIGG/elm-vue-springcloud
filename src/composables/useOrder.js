/**
 * 订单组合式函数
 * 封装订单相关的业务逻辑
 */
import { ref } from 'vue'
import { orderApi, cartApi } from '@/api'
import { getSession } from '@/utils/storage'
import { ElMessage } from 'element-plus'

export function useOrder() {
  // 当前用户
  const user = ref(getSession('user'))

  // 订单列表
  const orderList = ref([])

  // 当前订单详情
  const currentOrder = ref(null)

  // 加载状态
  const loading = ref(false)

  /**
   * 创建订单
   * @param {Object} orderData - 订单数据
   * @param {number} orderData.businessId - 商家ID
   * @param {number} orderData.daId - 收货地址ID
   * @param {number} orderData.orderTotal - 订单总金额
   * @returns {Promise<number|null>} 订单ID，失败返回null
   */
  const createOrder = async (orderData) => {
    if (!user.value?.userId) {
      ElMessage.warning('请先登录')
      return null
    }

    try {
      const orderId = await orderApi.create({
        userId: user.value.userId,
        businessId: orderData.businessId,
        daId: orderData.daId,
        orderTotal: orderData.orderTotal
      })

      if (orderId > 0) {
        ElMessage.success('订单创建成功')
        return orderId
      } else {
        ElMessage.error('创建订单失败')
        return null
      }
    } catch (error) {
      ElMessage.error('创建订单失败，请稍后重试')
      return null
    }
  }

  /**
   * 获取订单详情
   * @param {number} orderId - 订单ID
   * @returns {Promise<Object|null>} 订单详情
   */
  const fetchOrderDetail = async (orderId) => {
    if (!orderId) return null

    loading.value = true
    try {
      const order = await orderApi.getById(orderId)
      currentOrder.value = order
      return order
    } catch (error) {
      ElMessage.error('获取订单详情失败')
      return null
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取用户订单列表
   * @returns {Promise<Array>} 订单列表
   */
  const fetchOrderList = async () => {
    if (!user.value?.userId) return []

    loading.value = true
    try {
      const list = await orderApi.listByUserId(user.value.userId)
      orderList.value = list || []
      return orderList.value
    } catch (error) {
      ElMessage.error('获取订单列表失败')
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * 按状态获取订单列表
   * @param {number} state - 订单状态
   * @returns {Promise<Array>} 订单列表
   */
  const fetchOrdersByState = async (state) => {
    if (!user.value?.userId) return []

    loading.value = true
    try {
      const list = await orderApi.findByState({
        userId: user.value.userId,
        orderState: state
      })
      orderList.value = list || []
      return orderList.value
    } catch (error) {
      ElMessage.error('获取订单列表失败')
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取历史订单
   * @returns {Promise<Array>} 历史订单列表
   */
  const fetchOrderHistory = async () => {
    if (!user.value?.userId) return []

    loading.value = true
    try {
      const list = await orderApi.findHistory(user.value.userId)
      orderList.value = list || []
      return orderList.value
    } catch (error) {
      ElMessage.error('获取历史订单失败')
      return []
    } finally {
      loading.value = false
    }
  }

  /**
   * 支付订单
   * @param {number} orderId - 订单ID
   * @returns {Promise<boolean>} 支付是否成功
   */
  const payOrder = async (orderId) => {
    if (!orderId) return false

    try {
      const result = await orderApi.pay(orderId)
      if (result !== undefined) {
        ElMessage.success('支付成功')
        return true
      } else {
        ElMessage.error('支付失败')
        return false
      }
    } catch (error) {
      ElMessage.error('支付失败，请稍后重试')
      return false
    }
  }

  /**
   * 清空购物车（下单成功后调用）
   * @param {number} businessId - 商家ID
   */
  const clearBusinessCart = async (businessId) => {
    if (!user.value?.userId || !businessId) return

    try {
      const cartList = await cartApi.list({
        userId: user.value.userId,
        businessId
      })

      // 删除该商家的所有购物车项
      for (const item of cartList) {
        await cartApi.remove({
          userId: user.value.userId,
          businessId,
          foodId: item.foodId
        })
      }
    } catch (error) {
      console.error('清空购物车失败:', error)
    }
  }

  return {
    // 状态
    user,
    orderList,
    currentOrder,
    loading,

    // 方法
    createOrder,
    fetchOrderDetail,
    fetchOrderList,
    fetchOrdersByState,
    fetchOrderHistory,
    payOrder,
    clearBusinessCart
  }
}
