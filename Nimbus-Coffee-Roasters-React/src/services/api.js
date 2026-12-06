import { STATIC_PRODUCTS } from '../data/fallbackData';
import { FALLBACK_BREW_TIP } from '../utils/constants';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

export const IS_STATIC_FALLBACK =
  import.meta.env.VITE_USE_STATIC_FALLBACK === 'true';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  let response;

  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new Error(
      'Unable to reach the Nimbus Coffee API server. Make sure json-server is running on port 3001.'
    );
  }

  if (!response.ok) {
    let detail = '';
    try {
      const errorBody = await response.json();
      detail = errorBody?.message ? `: ${errorBody.message}` : '';
    } catch {
      detail = '';
    }
    throw new Error(
      `API request failed (${response.status} ${response.statusText})${detail}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

/**
 * Fetch all coffee products.
 * Uses static read-only db.json fallback when VITE_USE_STATIC_FALLBACK is true.
 */
export async function getProducts(options = {}) {
  if (IS_STATIC_FALLBACK) {
    return Promise.resolve([...STATIC_PRODUCTS]);
  }
  return request('/products', { signal: options.signal });
}

/**
 * Fetch a single coffee product by ID.
 */
export async function getProductById(id, options = {}) {
  if (IS_STATIC_FALLBACK) {
    const product = STATIC_PRODUCTS.find(
      (item) => String(item.id) === String(id)
    );
    if (!product) {
      throw new Error(`Product #${id} was not found.`);
    }
    return Promise.resolve({ ...product });
  }

  try {
    return await request(`/products/${id}`, { signal: options.signal });
  } catch (error) {
    if (error.message.includes('404')) {
      throw new Error(`Product #${id} was not found.`);
    }
    throw error;
  }
}

/**
 * Fetch all placed orders.
 */
export async function getOrders(options = {}) {
  if (IS_STATIC_FALLBACK) {
    return Promise.resolve([]);
  }
  return request('/orders?_sort=id&_order=desc', { signal: options.signal });
}

/**
 * Fetch a single order by ID.
 */
export async function getOrderById(id, options = {}) {
  if (IS_STATIC_FALLBACK) {
    throw new Error(
      'Order lookup requires the live json-server API, which is disabled in static fallback mode.'
    );
  }
  return request(`/orders/${id}`, { signal: options.signal });
}

/**
 * Create a new coffee order.
 */
export async function createOrder(orderPayload) {
  if (IS_STATIC_FALLBACK) {
    throw new Error(
      'Order submission is unavailable in static read-only deployment mode. Please run json-server locally with "npm run api".'
    );
  }
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(orderPayload),
  });
}

/**
 * Update an existing order (e.g., cancel order status).
 */
export async function updateOrder(id, updates) {
  if (IS_STATIC_FALLBACK) {
    throw new Error(
      'Order updates require the live json-server API, which is disabled in static fallback mode.'
    );
  }
  return request(`/orders/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

/**
 * Delete an order by ID.
 */
export async function deleteOrder(id) {
  if (IS_STATIC_FALLBACK) {
    throw new Error(
      'Order deletion requires the live json-server API, which is disabled in static fallback mode.'
    );
  }
  return request(`/orders/${id}`, {
    method: 'DELETE',
  });
}

/**
 * Fetch a daily tip from Advice Slip API with AbortController support.
 */
export async function getBrewTip(options = {}) {
  const response = await fetch('https://api.adviceslip.com/advice', {
    signal: options.signal,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch brew tip (${response.status})`);
  }

  const data = await response.json();
  return data?.slip?.advice || FALLBACK_BREW_TIP;
}
