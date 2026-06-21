/**
 * 收货地址相关接口
 * 对应后端 User_Service 的 DeliveryAddressController
 */
import request from '@/utils/request'

const addressApi = {
  /**
   * 新增收货地址
   * @param {Object} address - 地址信息
   * @param {string} address.userId - 用户ID
   * @param {string} address.address - 地址详情
   * @param {string} address.contactName - 联系人姓名
   * @param {number} address.contactSex - 联系人性别 (1:男, 0:女)
   * @param {string} address.contactTel - 联系电话
   * @returns {Promise<string>} 操作结果
   */
  save(address) {
    return request.post('/DeliveryAddressController/saveDeliveryAddress', address)
  },

  /**
   * 查询地址详情
   * @param {number} daId - 地址ID
   * @returns {Promise<Object>} 地址详情
   */
  getById(daId) {
    return request.post('/DeliveryAddressController/getDeliveryAddressById', daId)
  },

  /**
   * 查询用户地址列表
   * @param {string} userId - 用户ID
   * @returns {Promise<Array>} 地址列表
   */
  listByUserId(userId) {
    return request.post('/DeliveryAddressController/listDeliveryAddressByUserId', userId)
  },

  /**
   * 更新收货地址
   * @param {Object} address - 地址信息
   * @param {number} address.daId - 地址ID
   * @returns {Promise<string>} 操作结果
   */
  update(address) {
    return request.put('/DeliveryAddressController/updateDeliveryAddress', address)
  },

  /**
   * 删除收货地址
   * @param {number} daId - 地址ID
   * @returns {Promise<string>} 操作结果
   */
  remove(daId) {
    return request.delete('/DeliveryAddressController/removeDeliveryAddress', {
      data: { daId }
    })
  }
}

export default addressApi
