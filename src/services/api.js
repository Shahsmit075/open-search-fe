import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

// ... (getProductAnalytics and searchOrders functions are unchanged)
export const getProductAnalytics = async (filters = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/analytics/products`, { params: filters });
    return response.data;
  } catch (error) {
    console.error('Error fetching product analytics:', error);
    return { top_selling_products: { buckets: [] }, sales_by_category: { buckets: [] } };
  }
};
export const searchOrders = async (searchTerm) => {
  if (!searchTerm) return [];
  try {
    const response = await axios.get(`${API_BASE_URL}/search/ecommerce_orders`, {
      params: { q: searchTerm, type: 'fuzzy', size: 50 },
    });
    return response.data.hits || [];
  } catch (error) {
    console.error('Error searching orders:', error);
    return [];
  }
};


/**
 * NEW: Searches for orders based on a geographic location.
 */
export const searchByLocation = async (city, distance) => {
  if (!city) return [];
  try {
    const response = await axios.get(`${API_BASE_URL}/geo/search`, {
      params: { city, distance },
    });
    return response.data.hits || [];
  } catch (error) {
    console.error('Error searching by location:', error);
    return { error: error.response?.data?.message || 'Failed to fetch geo data.' };
  }
};
