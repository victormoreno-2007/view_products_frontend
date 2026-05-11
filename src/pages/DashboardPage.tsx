import { useEffect, useState } from "react";
import { getMyProducts } from "../features/products/service/productService";
import type { Product } from "../types/Products";
import { ProductCard } from "../components/cards/ProductCard";

export function MyProductspage() {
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
        return (
            <h1 className="flex min-h-screen items-center justify-center bg-[#07071A] px-6 text-center text-2xl font-semibold tracking-tight text-white md:text-3xl">
                cargando tus products...
            </h1>
        )
    }

    return (
        <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(44,170,255,0.18),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(94,58,226,0.22),_transparent_35%),linear-gradient(180deg,_#07071A_0%,_#0B1029_100%)] px-5 py-8 text-[#111827] sm:px-8 lg:px-12">
            <header className="mx-auto mb-8 max-w-7xl">
                <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                    Productos
                </h1>
            </header>

            {products.length === 0 ? (
                <p className="mx-auto max-w-7xl rounded-3xl border border-dashed border-[#2CAAFF]/40 bg-white px-6 py-12 text-center text-lg font-semibold text-[#4B5563] shadow-xl">
                    No hay productos disponibles
                </p>
            ) : (
                <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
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