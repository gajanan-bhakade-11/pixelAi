import api from './api';

export async function fetchPlansApi() {
  const { data } = await api.get('/payments/plans');
  return data;
}

export async function createOrderApi(packageId) {
  const { data } = await api.post('/payments/create-order', { packageId });
  return data;
}

export async function verifyPaymentApi(payload) {
  const { data } = await api.post('/payments/verify', payload);
  return data;
}

export async function fetchPaymentHistoryApi() {
  const { data } = await api.get('/payments/history');
  return data;
}

export async function fetchCreditHistoryApi() {
  const { data } = await api.get('/users/credit-history');
  return data;
}
