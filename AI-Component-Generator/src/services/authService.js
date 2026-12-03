import axios from 'axios'

const apiBaseUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '') || 'http://localhost:5000'

const API = axios.create({
  baseURL: `${apiBaseUrl}/api`,
  withCredentials: true
})

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const register = async (data) => {
  try {
    const res = await API.post('/auth/register', data)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    localStorage.setItem('token', res.data.token)
    return { success: true, user: res.data.user }
  } catch (error) {
    return { success: false, message: error.response?.data?.message || 'Something went wrong' }
  }
}

const login = async (data) => {
  try {
    const res = await API.post('/auth/login', data)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    localStorage.setItem('token', res.data.token)
    return { success: true, user: res.data.user }
  } catch (error) {
    return { success: false, message: error.response?.data?.message || 'Something went wrong' }
  }
}

const logout = async () => {
  try {
    await API.post('/auth/logout')
  } catch (error) {
    console.error(error)
  } finally {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }
}

const getToken = () => {
  return localStorage.getItem('token')
}

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user') || 'null')
}

export default { register, login, logout, getCurrentUser, getToken }