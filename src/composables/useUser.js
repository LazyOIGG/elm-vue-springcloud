/**
 * 用户认证组合式函数
 * 封装用户登录、注册、认证相关的业务逻辑
 */
import { ref, computed } from 'vue'
import { userApi } from '@/api'
import { getSession, setSession, removeSession } from '@/utils/storage'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

export function useUser() {
  const router = useRouter()

  // 当前用户信息
  const user = ref(getSession('user'))

  // 是否已登录
  const isLoggedIn = computed(() => !!user.value?.userId)

  /**
   * 用户登录
   * @param {string} userId - 用户ID（手机号）
   * @param {string} password - 密码
   * @returns {Promise<boolean>} 登录是否成功
   */
  const login = async (userId, password) => {
    if (!userId || !password) {
      ElMessage.warning('请输入用户ID和密码')
      return false
    }

    try {
      const result = await userApi.login({ userId, password })

      if (result) {
        // 保存用户信息
        user.value = result
        setSession('user', result)

        // 保存token（如果后端返回）
        if (result.token) {
          setSession('token', result.token)
        }

        ElMessage.success('登录成功')
        return true
      } else {
        ElMessage.error('用户不存在或密码错误')
        return false
      }
    } catch (error) {
      ElMessage.error('登录失败，请稍后重试')
      return false
    }
  }

  /**
   * 用户注册
   * @param {Object} userData - 用户信息
   * @param {string} userData.userId - 手机号
   * @param {string} userData.password - 密码
   * @param {string} userData.userName - 用户名
   * @param {number} userData.userSex - 性别
   * @returns {Promise<boolean>} 注册是否成功
   */
  const register = async (userData) => {
    if (!userData.userId || !userData.password) {
      ElMessage.warning('请填写完整信息')
      return false
    }

    try {
      // 检查用户是否已存在
      const exists = await userApi.checkExists({ userId: userData.userId })
      if (exists) {
        ElMessage.error('用户已存在')
        return false
      }

      // 注册
      const result = await userApi.register(userData)

      if (result !== undefined) {
        ElMessage.success('注册成功，请登录')
        return true
      } else {
        ElMessage.error('注册失败')
        return false
      }
    } catch (error) {
      ElMessage.error('注册失败，请稍后重试')
      return false
    }
  }

  /**
   * 退出登录
   */
  const logout = () => {
    user.value = null
    removeSession('user')
    removeSession('token')
    ElMessage.success('已退出登录')
    router.push('/login')
  }

  /**
   * 检查登录状态，未登录则跳转
   * @param {string} redirectPath - 未登录时的跳转路径
   * @returns {boolean} 是否已登录
   */
  const requireAuth = (redirectPath = '/login') => {
    if (!isLoggedIn.value) {
      ElMessage.warning('请先登录')
      router.push(redirectPath)
      return false
    }
    return true
  }

  /**
   * 更新用户信息
   * @param {Object} newUserData - 新的用户信息
   */
  const updateUser = (newUserData) => {
    user.value = { ...user.value, ...newUserData }
    setSession('user', user.value)
  }

  return {
    // 状态
    user,
    isLoggedIn,

    // 方法
    login,
    register,
    logout,
    requireAuth,
    updateUser
  }
}
