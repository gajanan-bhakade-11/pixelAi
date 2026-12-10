import api from './api';

export async function processImageApi(tool, formData) {
  const endpointMap = {
    'bg-remove': '/images/remove-bg',
    resize: '/images/resize',
    compress: '/images/compress',
    filter: '/images/filter',
    convert: '/images/convert',
  };
  const endpoint = endpointMap[tool];
  if (!endpoint) throw new Error(`Unsupported tool: ${tool}`);

  const { data } = await api.post(endpoint, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function fetchImageHistoryApi(page = 1, limit = 12) {
  const { data } = await api.get(`/images/history?page=${page}&limit=${limit}`);
  return data;
}

export async function deleteImageApi(id) {
  const { data } = await api.delete(`/images/${id}`);
  return data;
}
