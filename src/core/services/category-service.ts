import { API_URL } from "../config/env";

export const categoryService = {
  async getCategories() {
    const response = await fetch(`${API_URL}/categories`, {
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
    if (!response.ok) {
        throw new Error('Failed to fetch categories');
    }
    return await response.json();
    },

    async getCategoryById(id: number) {
        const response = await fetch(`${API_URL}/categories/${id}`, {
            headers: {  
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch category');
        }
        return await response.json();
    }

};