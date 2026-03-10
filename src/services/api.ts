import axios from 'axios'
import type { Contact, Post } from '@/types'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Error de conexión'
    return Promise.reject({ message, status: error.response?.status })
  }
)

export const contactsService = {
  async getAll(): Promise<Contact[]> {
    const { data } = await api.get<Contact[]>('/users')
    return data
  },

  async getById(id: number): Promise<Contact> {
    const { data } = await api.get<Contact>(`/users/${id}`)
    return data
  },

  async getPostsByUser(userId: number): Promise<Post[]> {
    const { data } = await api.get<Post[]>(`/users/${userId}/posts`)
    return data
  },
}

export default api
