import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建 axios 实例
/*
通过在这里切换后端端口使用不同版本的后端服务
1. localhost:8084: Servlet版
2. localhost:8085: SpringBoot版
3. localhost:13000: SpringCloud版
*/

const request = axios.create({
  baseURL: 'http://localhost:13000',
  timeout: 10000
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 从sessionStorage获取token
    const token = sessionStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token
    }

    if (['post', 'put', 'delete'].includes(config.method)) {
      config.headers['Content-Type'] = 'application/json'
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  response => {
    const res = response.data

    // 后端返回的格式: { code: 0, msg: "success", data: {...} }
    // code=0 表示成功，code=-1 表示失败

    if (res.code === 0 || res.code === 200) {
      // 成功：直接返回 data 字段的内容

      // 特殊处理：登录接口的 token 在 msg 字段中
      // 格式: "登录成功，token=xxx"
      if (res.msg && res.msg.includes('token=')) {
        const tokenMatch = res.msg.match(/token=(.+)/)
        if (tokenMatch) {
          const token = tokenMatch[1]
          // 保存 token 到 sessionStorage
          sessionStorage.setItem('token', token)
        }
      }

      return res.data
    } else {
      // 业务错误：显示错误信息并 reject
      ElMessage.error(res.msg || '请求失败')
      return Promise.reject(new Error(res.msg || '请求失败'))
    }
  },
  error => {
    console.error('API请求错误:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message
    })

    // HTTP 错误处理
    if (error.response?.status === 401) {
      // 未授权，清除token并跳转到登录页
      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')
      ElMessage.error('登录已过期，请重新登录')
      window.location.href = '/login'
    } else if (error.response?.status === 403) {
      ElMessage.error('没有权限访问')
    } else if (error.response?.status === 404) {
      ElMessage.error('请求的资源不存在')
    } else if (error.response?.status === 500) {
      ElMessage.error('服务器内部错误')
    } else if (error.response?.status === 503) {
      // 服务降级 - 跳转到熔断降级页面
      const errorInfo = {
        url: error.config?.url || '',
        code: 503,
        time: new Date().toLocaleString('zh-CN'),
        message: error.response?.data?.msg || '服务暂时不可用'
      }
      // 跳转到降级页面，携带错误信息
      window.location.href = `/fallback?errorInfo=${encodeURIComponent(JSON.stringify(errorInfo))}`
      return Promise.reject(error)
    } else {
      ElMessage.error(error.message || '网络错误')
    }

    return Promise.reject(error)
  }
)

export default request
