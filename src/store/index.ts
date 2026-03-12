import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: null as any,
    loading: false
  }),
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  actions: {
    setToken(token: string) {
      this.token = token
      localStorage.setItem('token', token)
    },
    clearToken() {
      this.token = ''
      localStorage.removeItem('token')
    },
    setUserInfo(userInfo: any) {
      this.userInfo = userInfo
    },
    setLoading(loading: boolean) {
      this.loading = loading
    }
  }
})
