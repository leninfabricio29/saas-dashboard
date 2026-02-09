import { categoryService } from "../services/category-service";

export const renderCategoryName = async (categoryId: number) => {
    try {
        const category = await categoryService.getCategoryById(categoryId);
        return category.name;
    } catch (error) {
        console.error('Error fetching category:', error);
        return 'Unknown Category';
    }
};