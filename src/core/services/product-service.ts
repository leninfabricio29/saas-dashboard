import { API_URL } from "../config/env";

export const productService = {
  async getProducts() {
    const response = await fetch(`${API_URL}/products`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return await response.json();
  }
};