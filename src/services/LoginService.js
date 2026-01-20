import api from '@/plugins/axios'
import { useUserStore } from '@/stores/user'

// Mock mode configuration - set to true to bypass real API
const MOCK_AUTH_ENABLED = import.meta.env.VITE_MOCK_AUTH === 'true'

// Mock users database
const MOCK_USERS = {
  admin: {
    password: 'admin',
    user: {
      id: 1,
      username: 'admin',
      fullname: 'Admin User',
      email: 'admin@example.com',
      role: 'admin'
    }
  },
  user: {
    password: 'user',
    user: {
      id: 2,
      username: 'user',
      fullname: 'Regular User',
      email: 'user@example.com',
      role: 'user'
    }
  },
  com: {
    password: 'com',
    user: {
      id: 3,
      username: 'com',
      fullname: 'Communication User',
      email: 'com@example.com',
      role: 'com'
    }
  }
}

// Generate a fake JWT-like token for mock auth
const generateMockToken = (username) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({ sub: username, exp: Date.now() + 86400000 }))
  const signature = btoa('mock-signature')
  return `${header}.${payload}.${signature}`
}

const LoginService = {
  async login(username, password) {
    // Use mock authentication if enabled
    if (MOCK_AUTH_ENABLED) {
      return this.mockLogin(username, password)
    }

    const params = new URLSearchParams()
    params.append('grant_type', 'password')
    params.append('username', username)
    params.append('password', password)
    params.append('scope', '')

    const response = await api.post('/auth/login', params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    })

    const token = response.data.access_token
    localStorage.setItem('token', token)

    // Recupera e salva utente
    const { default: UserService } = await import('./UserService.js')
    const user = await UserService.getCurrentUser()
    const userStore = useUserStore()
    userStore.setUser(user)

    return token
  },

  async mockLogin(username, password) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))

    const mockUser = MOCK_USERS[username]

    if (!mockUser || mockUser.password !== password) {
      throw new Error('Invalid credentials')
    }

    const token = generateMockToken(username)
    localStorage.setItem('token', token)
    localStorage.setItem('mockUser', JSON.stringify(mockUser.user))

    const userStore = useUserStore()
    userStore.setUser(mockUser.user)

    return token
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('mockUser')
    const userStore = useUserStore()
    userStore.clearUser()
  }
}

export default LoginService