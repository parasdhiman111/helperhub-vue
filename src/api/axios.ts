import axios from 'axios'
import { useAuthStore } from '../store/auth'

const api = axios.create({
  baseURL: "http://localhost:5092/api",
})

// Interceptor to add token
api.interceptors.request.use(config => {
  const auth = useAuthStore()
  if (auth.accessToken) {
    config.headers.Authorization = `Bearer ${auth.accessToken}`
  }
  return config
})

export default api