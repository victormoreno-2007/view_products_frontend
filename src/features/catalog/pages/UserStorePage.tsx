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
            if (!userId) {
                setIsLoading(false);
                return;
            }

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
            <div className="flex flex-grow flex-col items-center justify-center bg-transparent px-5 py-12">
                <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-3xl border border-white/5 bg-[#111827]/80 px-8 py-12 text-center shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="relative flex h-16 w-16 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full bg-cyan-400/20" />
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]" />
                    </div>

                    <div>
                        <p className="animate-pulse text-xl font-bold tracking-tight text-white">
                            Cargando vitrina
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Estamos consultando los productos de este vendedor...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-grow bg-transparent pb-16 selection:bg-purple-500/30">
            

            <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:px-12">
                {products.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                            <svg className="h-8 w-8 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m21 8-9-5-9 5 9 5 9-5Z" />
                                <path d="m3 8 9 5 9-5" />
                                <path d="M3 8v8l9 5 9-5V8" />
                            </svg>
                        </div>

                        <h2 className="text-xl font-bold text-white sm:text-2xl">
                            Este vendedor aún no tiene productos
                        </h2>

                        <p className="mt-2 max-w-sm text-sm text-slate-400">
                            Cuando publique artículos, aparecerán aquí.
                        </p>
                    </div>
                ) : (
                    <section className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((currentproducto) => (
                            <ProductCard
                                key={currentproducto.id}
                                product={currentproducto}
                            />
                        ))}
                    </section>
                )}
            </section>
        </div>
    );
}

export default UserStorePage;