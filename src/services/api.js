import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://hashage.onrender.com',
  timeout: 30000,
})

api.interceptors.request.use(cfg => {
  const t = localStorage.getItem('hg_token')
  if (t) cfg.headers.Authorization = `Bearer ${t}`
  return cfg
})

api.interceptors.response.use(
  res => res,
  err => {
    const msg =
      err.response?.data?.message ||
      (err.code === 'ECONNABORTED' ? 'Délai d\'attente dépassé' : 'Erreur réseau')
    return Promise.reject(new Error(msg))
  }
)

export default api
