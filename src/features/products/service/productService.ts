import apiProducts from "../../../api/api";

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imagePath: string;
    userId: string;
}

export async function getMyProducts(): Promise<Product[]> {
    try {
        const response =  await apiProducts.get<Product[]>('/products/my-products');

        console.log('Productos: ', response.data);

        return response.data;
        
    } catch (error) {
        console.log('Error al cargar los productos', error);
        throw error;
    }
}