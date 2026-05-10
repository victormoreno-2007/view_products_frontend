import { useEffect, useState } from "react";
import { getMyProducts } from "../features/products/service/productService";
import type { Product } from "../types/Products";
import { ProductCard } from "../components/cards/ProductCard";
import useAuthStore from "../store/useAuthStore";

export function MyProductspage() {
    const user = useAuthStore((state) => state.user);

    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        const fetchMyProducts = async () => {
            try {
                const myProducts = await getMyProducts();

                setProducts(myProducts);

                console.log('Productos ', myProducts);
                
            } catch (error) {
                console.log('Error al cargas los productos');
                
            }finally {
            setIsLoading(false);
            }
        };
        fetchMyProducts();
    }, []);

    if (isLoading) { 
        return <h1>cargando tus products...</h1>
    }
    return (
        <main>
            <h1>Productos</h1>

            <p className="mb-4 text-blue-600">Comparte tu tienda: http://localhost:5173/store/{user?.id}</p>

            {products.length === 0 ? (
                <p>No hay productos disponibles</p>
            ) : (
                <section>
                    {products.map((products) => (
                        <ProductCard 
                        key={products.id}
                        product={products}
                        />
                    ))}
            </section>
            )}
        </main>
    )
}

export default MyProductspage;