import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPublicUserproducts } from "../services/CatalogService";
import { ProductCard } from "../../../components/cards/ProductCard";
import type { Product } from "../../../types/Products";

export function UserStorePage() {
    const { userId } = useParams<{ userId: string }>(); 
    
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUserProducts = async () => {
            if (!userId) return; 
            
            try {
                const response = await getPublicUserproducts(userId, 0, 10);
                setProducts(response.products);
            } catch (error) {
                console.log("Error al cargar la tienda del usuario: ", error);
            } finally {
                setIsLoading(false);
            }
        };
        
        fetchUserProducts();
    }, [userId]); 

    if (isLoading) {
        return <h1>Cargando Tienda...</h1>
    }

    return (
        <main>
            <h1>Vitrina del Usuario</h1>
            {products.length === 0 ? (
                <p>Este usuario aún no tiene productos.</p>
            ) : (
                <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {products.map((currentproducto) => (
                        <ProductCard 
                            key={currentproducto.id}
                            product={currentproducto}
                        />
                    ))}
                </section>
            )}
        </main>
    )
}
export default UserStorePage;