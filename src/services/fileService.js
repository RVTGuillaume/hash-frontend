import api from './api'

export const uploadFile = async (file, onProgress) => {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post('/files/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: e => onProgress?.(Math.round(e.loaded / e.total * 100)),
  })
  return data.data
}

export const uploadMultiple = async (files, onProgress) => {
  const form = new FormData()
  files.forEach(f => form.append('files', f))
  const { data } = await api.post('/files/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data', 'x-upload-multiple': 'true' },
    onUploadProgress: e => onProgress?.(Math.round(e.loaded / e.total * 100)),
  })
  return Array.isArray(data.data) ? data.data : [data.data]
}

export const verifyFile = async (fileId, file) => {
  const form = new FormData()
  form.append('file', file)
  form.append('fileId', fileId)
  const { data } = await api.post('/files/verify', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data.data
}

export const getFiles = async (params = {}) => {
  const { data } = await api.get('/files', { params })
  return data
}

export const getFile = async (id) => (await api.get(`/files/${id}`)).data.data
