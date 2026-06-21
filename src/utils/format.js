/**
 * 格式化工具模块
 * 提供各种数据格式化方法
 */

/**
 * 性别过滤器
 * @param {number} sex - 性别代码 (1: 男, 0: 女)
 * @returns {string} 性别文本
 */
export const sexFilter = (sex) => sex === 1 ? '先生' : '女士'

/**
 * 价格格式化为两位小数
 * @param {number} price - 价格
 * @returns {string} 格式化后的价格字符串
 */
export const formatPrice = (price) => (price || 0).toFixed(2)

/**
 * 订单状态文本映射
 * @param {number} state - 状态代码
 * @returns {string} 状态文本
 */
export const orderStateFilter = (state) => {
  const stateMap = {
    0: '待支付',
    1: '已支付',
    2: '已接单',
    3: '配送中',
    4: '已完成',
    5: '已取消'
  }
  return stateMap[state] || '未知状态'
}

/**
 * 订单状态颜色映射
 * @param {number} state - 状态代码
 * @returns {string} 颜色类名
 */
export const orderStateColor = (state) => {
  const colorMap = {
    0: 'text-orange-500',
    1: 'text-blue-500',
    2: 'text-green-500',
    3: 'text-purple-500',
    4: 'text-gray-500',
    5: 'text-red-500'
  }
  return colorMap[state] || 'text-gray-500'
}

/**
 * 手机号脱敏处理
 * @param {string} phone - 手机号
 * @returns {string} 脱敏后的手机号
 */
export const maskPhone = (phone) => {
  if (!phone || phone.length !== 11) return phone || ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

/**
 * 截断文本
 * @param {string} text - 原文本
 * @param {number} maxLen - 最大长度
 * @returns {string} 截断后的文本
 */
export const truncateText = (text, maxLen = 20) => {
  if (!text) return ''
  return text.length > maxLen ? text.substring(0, maxLen) + '...' : text
}

/**
 * 生成随机评分（模拟数据用）
 * @returns {number} 4.0-4.5之间的随机评分
 */
export const generateRandomRating = () => {
  return 4.5 - Math.random() * 0.5
}

/**
 * 生成随机月销量（模拟数据用）
 * @returns {number} 500-2500之间的随机销量
 */
export const generateRandomSales = () => {
  return Math.floor(Math.random() * 2000) + 500
}

/**
 * 生成随机配送时间（模拟数据用）
 * @returns {number} 20-40分钟之间的随机时间
 */
export const generateRandomDeliveryTime = () => {
  return Math.floor(Math.random() * 20) + 20
}
