import { useEffect, useState } from "react";
import { getAllProducts } from "../services/CatalogService";
import { ProductCard } from "../../../components/cards/ProductCard";
import type { Product } from "../../../types/Products";

export function CatalogPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getAllProducts(0, 10);

                setProducts(response.products);

                console.log("Productos cargados:", response.products);
            } catch (error) {
                console.log("Error al cargar en esta pagina: ", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (isLoading) {
        return (
            <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center bg-transparent px-5">
                <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-3xl border border-white/5 bg-[#111827]/80 px-8 py-12 text-center shadow-2xl shadow-black/50 backdrop-blur-xl">
                    <div className="relative flex h-16 w-16 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full bg-cyan-400/20" />
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]" />
                    </div>

                    <div>
                        <p className="animate-pulse text-xl font-bold tracking-tight text-white">
                            Cargando catálogo
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Preparando la mejor selección de productos...
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[calc(100vh-80px)] bg-transparent pb-16 selection:bg-cyan-500/30">
            {/* Header / Hero Section */}
            <header className="relative w-full overflow-hidden border-b border-white/5 bg-transparent px-5 py-20 text-center sm:px-8 lg:px-12">
                {/* Background decorative elements */}
                <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-full max-w-4xl -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
                <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

                <div className="relative mx-auto flex max-w-5xl flex-col items-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md">
                        <span className="flex h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                        <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                            Catálogo Global
                        </span>
                    </div>

                    <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
                        Descubre productos <br className="hidden sm:block" />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                            excepcionales
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                        Explora una selección curada de artículos únicos publicados por nuestra vibrante comunidad de vendedores.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-300 shadow-xl backdrop-blur-md transition-all hover:bg-white/10">
                            <span className="text-white font-bold">{products.length}</span>
                            <span>Productos</span>
                        </div>
                    </div>
                </div>
            </header>

            <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:px-12">
                {products.length === 0 ? (
                    <div className="relative flex min-h-[40vh] w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/5 bg-[#111827]/50 px-6 py-16 text-center shadow-2xl backdrop-blur-xl sm:px-10">
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />
                        
                        <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-inner">
                            <svg className="h-10 w-10 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 8-9-5-9 5 9 5 9-5Z" />
                                <path d="m3 8 9 5 9-5" />
                                <path d="M3 8v8l9 5 9-5V8" />
                                <path d="M12 13v8" />
                            </svg>
                        </div>

                        <h2 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            Catálogo vacío
                        </h2>

                        <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                            Aún no hay productos publicados. Sé el primero en compartir algo increíble con la comunidad.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((currentproducto) => (
                            <ProductCard
                                key={currentproducto.id}
                                product={currentproducto}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default CatalogPage;