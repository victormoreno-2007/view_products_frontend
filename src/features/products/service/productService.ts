import apiProducts from "../../../api/api";

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imagePath: string;
    userId: string;
}

export interface ProductCreateDTO {
    name: string;
    description: string;
    price: number;
    image: File;
}

export interface ProductUpdateDTO {
    name?: string;
    description?: string;
    price?: number;
    imagePath?: string;
}

export async function getMyProducts(): Promise<Product[]> {
    try {
        const response = await apiProducts.get<Product[]>('/products/my-products');

        console.log('Productos: ', response.data);

        return response.data;

    } catch (error) {
        console.log('Error al cargar los productos', error);
        throw error;
    }
}

export async function createProduct(product: ProductCreateDTO) {
    try {
        const formData = new FormData();

        formData.append('name', product.name);
        formData.append('description', product.description);
        formData.append('price', product.price.toString());
        formData.append('image', product.image);

        const response = await apiProducts.post<Product>('/products', formData);

        return response.data;


    } catch (error) {
        console.error("Error al crear el producto", error);
        throw error;
    }

}

export async function updateProduct(id: string, data: ProductUpdateDTO): Promise<Product> {
    try {
        const response = await apiProducts.put(`/products/${id}`, data);
        return response.data;
    } catch (error) {
        console.error("Error al actualizar el producto", error);
        throw error;
    }
}

export async function deleteProduct(id: string): Promise<void> {
    try {
        await apiProducts.delete(`/products/${id}`);
        console.log('Producto eliminado');

    } catch (error) {
        console.log('Error al eliminar el producto');
        throw error;

    }
}