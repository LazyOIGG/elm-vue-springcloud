/**
 * 购物车相关接口
 * 对应后端 Cart_Service 的 CartController
 */
import request from '@/utils/request'

const cartApi = {
  /**
   * 查询购物车列表
   * @param {Object} params - 查询参数
   * @param {string} params.userId - 用户ID
   * @param {number} [params.businessId] - 商家ID（可选，不传则查全部）
   * @returns {Promise<Array>} 购物车列表
   */
  list(params) {
    return request.post('/CartController/listCart', params)
  },

  /**
   * 添加商品到购物车
   * @param {Object} cart - 购物车数据
   * @param {string} cart.userId - 用户ID
   * @param {number} cart.businessId - 商家ID
   * @param {number} cart.foodId - 食品ID
   * @returns {Promise<string>} 操作结果
   */
  save(cart) {
    return request.post('/CartController/saveCart', cart)
  },

  /**
   * 更新购物车商品数量
   * @param {Object} cart - 购物车数据
   * @param {string} cart.userId - 用户ID
   * @param {number} cart.businessId - 商家ID
   * @param {number} cart.foodId - 食品ID
   * @param {number} cart.quantity - 新数量
   * @returns {Promise<string>} 操作结果
   */
  update(cart) {
    return request.put('/CartController/updateCart', cart)
  },

  /**
   * 删除购物车商品
   * @param {Object} cart - 购物车数据
   * @param {string} cart.userId - 用户ID
   * @param {number} cart.businessId - 商家ID
   * @param {number} cart.foodId - 食品ID
   * @returns {Promise<string>} 操作结果
   */
  remove(cart) {
    return request.delete('/CartController/removeCart', { data: cart })
  },

  /**
   * 清空购物车
   * @param {Object} params - 参数
   * @param {string} params.userId - 用户ID
   * @param {number} params.businessId - 商家ID
   * @returns {Promise<string>} 操作结果
   */
  clear(params) {
    return request.post('/CartController/clearCart', params)
  }
}

export default cartApi
