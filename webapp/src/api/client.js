// API client — barcha so'rovlarda initData header qo'shadi

const BASE = '/api';

function getInitData() {
  if (window.Telegram?.WebApp?.initData) {
    return window.Telegram.WebApp.initData;
  }
  // Brauzerda test uchun bo'sh string (server development rejimida qabul qiladi)
  return '';
}

async function request(method, path, body) {
  const headers = {
    'Content-Type': 'application/json',
    'x-telegram-init-data': getInitData(),
  };

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({ error: 'JSON parse xatosi' }));

  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }

  return data;
}

export const api = {
  get:  (path)        => request('GET',  path),
  post: (path, body)  => request('POST', path, body),
};

// ---- API endpoints ----

export function getMe()          { return api.get('/me'); }
export function getConfig()      { return api.get('/config'); }
export function getWallet()      { return api.get('/wallet'); }
export function getOrders()      { return api.get('/orders'); }
export function getOrder(id)     { return api.get(`/orders/${id}`); }

export function createOrder(data) {
  return api.post('/orders', data);
}

export function payMock(orderId) {
  return api.post(`/orders/${orderId}/pay-mock`);
}
