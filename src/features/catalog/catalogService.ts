import apiProducts from "../../api/api";
import type { Product } from "../../types/Products";

interface PageResponse<T> {
    content: T[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
}

export async function getAllProducts(page: number, size: number) {
    try {
        const response = await apiProducts.get<PageResponse<Product>>('/products', {params: {page, size}});

        const data = response.data;

        return {
            products: data.content,
            totalPages: data.totalPages,

        }
    } catch (error) {
        console.log("Error al obtener los productos" + error);

        throw error;
        
    }
}