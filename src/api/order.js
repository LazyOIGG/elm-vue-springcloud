/**
 * 订单相关接口
 * 对应后端 Order_Service 的 OrdersController
 */
import request from '@/utils/request'

const orderApi = {
  /**
   * 创建订单
   * @param {Object} order - 订单数据
   * @param {string} order.userId - 用户ID
   * @param {number} order.businessId - 商家ID
   * @param {number} order.daId - 收货地址ID
   * @param {number} order.orderTotal - 订单总金额
   * @returns {Promise<number>} 订单ID
   */
  create(order) {
    return request.post('/OrdersController/createOrders', order)
  },

  /**
   * 批量创建订单
   * @param {Array} ordersList - 订单列表
   * @returns {Promise<Array<number>>} 订单ID列表
   */
  createBatch(ordersList) {
    return request.post('/OrdersController/createBatchOrders', ordersList)
  },

  /**
   * 获取订单详情（含明细）
   * @param {number} orderId - 订单ID
   * @returns {Promise<Object>} 订单详情
   */
  getById(orderId) {
    return request.post('/OrdersController/getOrdersById', orderId)
  },

  /**
   * 获取基本订单信息
   * @param {number} orderId - 订单ID
   * @returns {Promise<Object>} 订单基本信息
   */
  getSimple(orderId) {
    return request.post('/OrdersController/getOrdersByIdSimple', orderId)
  },

  /**
   * 查询用户订单列表
   * @param {string} userId - 用户ID
   * @returns {Promise<Array>} 订单列表
   */
  listByUserId(userId) {
    return request.post('/OrdersController/listOrdersByUserId', userId)
  },

  /**
   * 按状态查询订单
   * @param {Object} params - 查询参数
   * @param {string} params.userId - 用户ID
   * @param {number} params.orderState - 订单状态
   * @returns {Promise<Array>} 订单列表
   */
  findByState(params) {
    return request.post('/OrdersController/findOrdersByUserAndState', params)
  },

  /**
   * 查询历史订单
   * @param {string} userId - 用户ID
   * @returns {Promise<Array>} 历史订单列表
   */
  findHistory(userId) {
    return request.post('/OrdersController/findOrderHistory', userId)
  },

  /**
   * 支付订单
   * @param {number} orderId - 订单ID
   * @returns {Promise<string>} 操作结果
   */
  pay(orderId) {
    return request.post('/OrdersController/payOrders', orderId)
  }
}

export default orderApi
