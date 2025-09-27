import { defineStore } from 'pinia'
import axios from 'axios'

interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: string
}

interface AuthState {
  user: User | null
  accessToken: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') as string) : null,
    accessToken: localStorage.getItem('accessToken') || null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.accessToken && !!state.user
  },
  actions: {
    async login(email: string, password: string) {
      try {
        const res = await axios.post('http://localhost:5092/api/auth/login', { email, password })
        this.accessToken = res.data.accessToken
        this.user = res.data.userModel
        localStorage.setItem('accessToken', this.accessToken || '')
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (error) {
        throw error
      }
    },
    async signup(payload: { email: string, password: string, firstName: string, lastName: string }) {
      try {
        const res = await axios.post('http://localhost:5092/api/auth/signup', payload)
        this.accessToken = res.data.accessToken
        this.user = res.data.userModel
        localStorage.setItem('accessToken', this.accessToken || '')
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (error) {
        throw error
      }
    },
    logout() {
      this.accessToken = null
      this.user = null
      localStorage.removeItem('accessToken')
      localStorage.removeItem('user')
    }
  }
})