/**
 * 统一存储管理模块
 * 提供 sessionStorage 和 localStorage 的操作方法
 */

const storage = {
  // ============ SessionStorage ============

  /**
   * 获取 sessionStorage 数据
   * @param {string} key - 键名
   * @returns {any|null} 解析后的值，不存在则返回 null
   */
  getSession(key) {
    const value = window.sessionStorage.getItem(key)
    return value ? JSON.parse(value) : null
  },

  /**
   * 设置 sessionStorage 数据
   * @param {string} key - 键名
   * @param {any} value - 值（会被 JSON 序列化）
   */
  setSession(key, value) {
    window.sessionStorage.setItem(key, JSON.stringify(value))
  },

  /**
   * 移除 sessionStorage 数据
   * @param {string} key - 键名
   */
  removeSession(key) {
    window.sessionStorage.removeItem(key)
  },

  /**
   * 清空 sessionStorage
   */
  clearSession() {
    window.sessionStorage.clear()
  },

  // ============ LocalStorage ============

  /**
   * 获取 localStorage 数据
   * @param {string} key - 键名
   * @returns {any|null} 解析后的值，不存在则返回 null
   */
  getLocal(key) {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : null
  },

  /**
   * 设置 localStorage 数据
   * @param {string} key - 键名
   * @param {any} value - 值（会被 JSON 序列化）
   */
  setLocal(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value))
  },

  /**
   * 移除 localStorage 数据
   * @param {string} key - 键名
   */
  removeLocal(key) {
    window.localStorage.removeItem(key)
  },

  /**
   * 清空 localStorage
   */
  clearLocal() {
    window.localStorage.clear()
  }
}

export default storage

// 命名导出 - SessionStorage
export const { getSession, setSession, removeSession, clearSession } = storage

// 命名导出 - LocalStorage
export const { getLocal, setLocal, removeLocal, clearLocal } = storage
