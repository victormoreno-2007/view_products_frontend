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
        return (
            <h1 className="flex min-h-screen items-center justify-center bg-[#07071A] px-6 text-center text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Cargando Tienda...
            </h1>
        )
    }

    return (
        <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(44,170,255,0.18),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(94,58,226,0.22),_transparent_35%),linear-gradient(180deg,_#07071A_0%,_#0B1029_42%,_#F8F9FC_42%,_#F8F9FC_100%)] px-5 py-8 text-[#111827] sm:px-8 lg:px-12">
            <h1 className="mx-auto max-w-7xl text-4xl font-black tracking-tight text-white sm:text-5xl">
                Vitrina del Usuario
            </h1>

            {products.length === 0 ? (
                <p className="mx-auto mt-8 max-w-7xl rounded-3xl border border-dashed border-[#2CAAFF]/40 bg-white px-6 py-12 text-center text-lg font-semibold text-[#4B5563] shadow-xl">
                    Este usuario aún no tiene productos.
                </p>
            ) : (
                <section className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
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