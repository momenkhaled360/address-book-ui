import api from './api'

import type { Login } from '@/types/account/Login'
import type { Register } from '@/types/account/Register'

class AuthService {
  async login(data: Login) {
    const response = await api.post('/auth/login', data)

    return response.data
  }

  async register(data: Register) {
    const response = await api.post('/auth/register', data)

    return response.data
  }
}

export default new AuthService()
