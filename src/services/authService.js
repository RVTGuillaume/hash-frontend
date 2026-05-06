import api from './api'
export const login    = async (e,p) => (await api.post('/auth/login',    {email:e,password:p})).data.data
export const register = async (e,p) => (await api.post('/auth/register', {email:e,password:p})).data.data
