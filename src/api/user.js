/**
 * 用户相关接口
 * 对应后端 User_Service 的 UserController
 */
import request from '@/utils/request'

const userApi = {
  /**
   * 用户登录
   * @param {Object} user - 登录信息
   * @param {string} user.userId - 用户ID（手机号）
   * @param {string} user.password - 密码
   * @returns {Promise<Object>} 用户信息（含token）
   */
  login(user) {
    return request.post('/UserController/getUserByIdByPass', user)
  },

  /**
   * 检查用户是否存在
   * @param {Object} user - 用户信息
   * @param {string} user.userId - 用户ID（手机号）
   * @returns {Promise<boolean>} 是否存在
   */
  checkExists(user) {
    return request.post('/UserController/getUserById', user)
  },

  /**
   * 用户注册
   * @param {Object} user - 用户信息
   * @param {string} user.userId - 用户ID（手机号）
   * @param {string} user.password - 密码
   * @param {string} user.userName - 用户名
   * @param {number} user.userSex - 性别 (1:男, 0:女)
   * @returns {Promise<string>} 操作结果
   */
  register(user) {
    return request.post('/UserController/saveUser', user)
  }
}

export default userApi
