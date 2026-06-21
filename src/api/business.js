/**
 * 商家和食品相关接口
 * 对应后端 Business_Service 的 BusinessController
 */
import request from '@/utils/request'

const businessApi = {
  /**
   * 按分类查商家
   * @param {number} orderTypeId - 分类ID (1-10)
   * @returns {Promise<Array>} 商家列表
   */
  listByOrderTypeId(orderTypeId) {
    return request.post('/BusinessController/listBusinessByOrderTypeId', orderTypeId)
  },

  /**
   * 按ID查商家详情
   * @param {number} businessId - 商家ID
   * @returns {Promise<Object>} 商家信息
   */
  getById(businessId) {
    return request.post('/BusinessController/getBusinessById', businessId)
  },

  /**
   * 查询所有商家
   * @returns {Promise<Array>} 所有商家列表
   */
  listAll() {
    return request.post('/BusinessController/listAllBusiness')
  },

  /**
   * 按商家ID查询食品列表
   * @param {number} businessId - 商家ID
   * @returns {Promise<Array>} 食品列表
   */
  listFoodByBusinessId(businessId) {
    return request.post('/FoodController/listFoodByBusinessId', businessId)
  }
}

export default businessApi
