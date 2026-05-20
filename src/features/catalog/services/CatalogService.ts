import apiProducts from "../../../api/api";
import type { Product } from "../../../types/Products";


export interface GetAllProductsResponse {
    products: Product[];
    totalpages: number;
    totalElements: number;
    currentPage: number;
    pageSize: number;
    isFirst: boolean;
    isLast: boolean;
}

export async function getAllProducts(page: number, size: number) : Promise<GetAllProductsResponse> {
    try {
        const response = await apiProducts.get('/products', {
            params: {
                page,
                size
            }
        });

        const data = response.data;

        return {
            products: data.content ?? [],
            totalpages: data.totalPages ?? 0,
            totalElements : data.totalElements ?? 0,
            currentPage: data.number ?? page,
            pageSize: data.size ?? size,
            isFirst: data.first ?? true,
            isLast: data.last ?? true,
        };
    } catch (error) {
        console.log("Error al obtener los productos", error);
        throw error;
        
    }
}

export async function getPublicUserproducts(userId:string, page: number, size:number) {
    try {
        const response = await apiProducts.get(`/products/user/${userId}`, {params:{page, size}
        });

        const data = response.data;

        return {
            products: data.content ?? [],
            totalpages: data.totalPages ?? 0,
            totalElements : data.totalElements ?? 0,
            currentPage: data.number ?? page,
            pageSize: data.size ?? size,
            isFirst: data.first ?? true,
            isLast: data.last ?? true,
        }
    } catch (error) {
        console.log("Error al obtener los productos de usuario", error);
        throw error;
        
    }
}

export async function getProductById(id:string): Promise<Product> {
    try {
        const response = await apiProducts.get(`/products/${id}`)
        return response.data;
    } catch (error) {
        console.log("error al obtener el producto", error);
        throw error;
    }
}