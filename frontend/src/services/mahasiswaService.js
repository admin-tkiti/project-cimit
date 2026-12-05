import api from './api';

export async function getAllMahasiswa(search = '') {
  const params = search.trim() ? { search: search.trim() } : {};
  const response = await api.get('/mahasiswa', { params });
  return response.data;
}

export async function getMahasiswaById(id) {
  const response = await api.get(`/mahasiswa/${id}`);
  return response.data;
}

export async function createMahasiswa(payload) {
  const response = await api.post('/mahasiswa', payload);
  return response.data;
}

export async function updateMahasiswa(id, payload) {
  const response = await api.put(`/mahasiswa/${id}`, payload);
  return response.data;
}

export async function deleteMahasiswa(id) {
  const response = await api.delete(`/mahasiswa/${id}`);
  return response.data;
}
