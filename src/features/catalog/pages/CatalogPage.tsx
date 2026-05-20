import { useEffect, useState } from "react";
import { getMyProducts } from "../../products/service/productService";
import { ProductCard } from "../../../components/cards/ProductCard";
import type { Product } from "../../../types/Products";
import { Link } from "react-router-dom";

export function CatalogPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const myProducts = await getMyProducts();
                setProducts(myProducts);
            } catch (error) {
                console.log("Error al cargar productos:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (isLoading) {
        return (
            <div className="flex flex-1 items-center justify-center px-5 py-12">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400" />
            </div>
        );
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col bg-transparent selection:bg-cyan-500/30">
            <header className="shrink-0 border-b border-white/5 px-5 py-8">
                <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Mis productos</h1>
            </header>

            <section className="flex min-h-0 flex-1 flex-col px-5 py-8">
                {products.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/5 bg-app-panel/50 px-6 py-16 text-center">
                        <h2 className="text-xl font-bold text-white">No tienes productos</h2>
                        <p className="mt-2 text-sm text-slate-400">
                            Cuando publiques uno, aparecerá aquí.
                        </p>
                        <Link
                            to="/create-product"
                            className="mt-6 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5"
                        >
                            Crear producto
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} variant="dashboard" />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default CatalogPage;
