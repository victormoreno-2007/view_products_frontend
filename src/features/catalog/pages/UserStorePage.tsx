import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPublicUserproducts } from "../services/CatalogService";
import { ProductCard } from "../../../components/cards/ProductCard";
import type { Product } from "../../../types/Products";
import { useStoreView } from "../../../hooks/useStoreView";

export function UserStorePage() {
    const { userId } = useParams<{ userId: string }>();
    const navigate = useNavigate();
    const { isOwnStore, isCustomerStoreView } = useStoreView();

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
            <div className="flex grow flex-col items-center justify-center bg-transparent px-5 py-12">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400" />
            </div>
        );
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col bg-transparent selection:bg-purple-500/30">
            {isOwnStore && (
                <header className="shrink-0 border-b border-white/5 px-5 py-4">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="inline-flex items-center gap-2 border-0 bg-transparent text-sm font-medium text-slate-400 transition hover:text-cyan-300 cursor-pointer"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Volver al panel
                    </button>
                </header>
            )}

            {isCustomerStoreView && (
                <header className="shrink-0 border-b border-white/5 px-5 py-8">
                    <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Productos disponibles</h1>
                </header>
            )}

            <section className="w-full px-5 py-8 sm:px-8">
                {products.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <h2 className="text-xl font-bold text-white">No hay productos disponibles</h2>
                        <p className="mt-2 text-sm text-slate-400">Vuelve más tarde para ver novedades.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default UserStorePage;
