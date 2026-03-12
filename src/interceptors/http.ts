import axios from "axios"
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios"
import router from "../router"
import { useAppStore } from "../store"

const http: AxiosInstance = axios.create({
  timeout: 8000,
  baseURL: 'http://localhost:8082'
})

// 请求拦截器
http.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const store = useAppStore()
    if (config.url && !config.url.includes('/user/login') && !config.url.includes('/user/register')) {
      config.headers = config.headers || {}
      config.headers.Authorization = 'Bearer ' + store.token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
http.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.data.code === 400) {
      const store = useAppStore()
      store.clearToken()
      router.replace('/')
      console.log('token 过期')
    }
    return response
  },
  (error) => {
    return Promise.reject(error)
  }
)

export default http
