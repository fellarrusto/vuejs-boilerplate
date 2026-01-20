import api from '@/plugins/axios'

const UserService = {
  async getCurrentUser() {
    const response = await api.get('/users/me')
    return response.data
  },

  async list() {
    const response = await api.get('/users/')
    return response.data
  },

  async get(userId) {
    const response = await api.get(`/users/${userId}`)
    return response.data
  },

  async create(payload) {
    const response = await api.post('/auth/register', payload)
    return response.data
  },

  async update(userId, payload) {
    const response = await api.put(`/users/${userId}`, payload)
    return response.data
  },

  async delete(userId) {
    const response = await api.delete(`/users/${userId}`)
    return response.data
  }
}

export default UserService
