import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Product } from "../../../types/Products";
import { getProductById } from "../services/CatalogService";

function formatPrice(price: number): string {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(price);
}

export function ProductDetailPage() {
    const { id } = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;

            setIsLoading(true);
            setError(null);
            setImageError(false);

            try {
                const fetchedProduct = await getProductById(id);
                setProduct(fetchedProduct);
            } catch (error) {
                setError(
                    "Producto no encontrado o no disponible en este momento."
                );
            } finally {
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    // 1. ESTADO DE CARGA
    if (isLoading) {
        return (
            <div className="flex grow flex-col items-center justify-center bg-transparent px-5 py-24">
                <div className="flex flex-col items-center gap-6 rounded-3xl border border-white/5 bg-app-panel/80 px-12 py-16 text-center shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                    <div className="relative flex h-16 w-16 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full bg-cyan-400/20" />
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400" />
                    </div>
                    <p className="animate-pulse text-xl font-bold tracking-tight text-white">
                        Cargando producto...
                    </p>
                </div>
            </div>
        );
    }

    // 2. ESTADO DE ERROR O PRODUCTO NO ENCONTRADO
    if (error || !product) {
        return (
            <div className="flex grow flex-col items-center justify-center bg-transparent px-5 py-24">
                <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-red-500/20 bg-app-panel/60 px-8 py-12 text-center backdrop-blur-xl">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-3xl text-red-400 font-bold">
                        !
                    </div>
                    <p className="text-lg font-bold text-white">
                        {error ||
                            "No se pudo cargar la información del producto."}
                    </p>
                    <Link
                        to="/catalog"
                        className="mt-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-cyan-500/20 hover:text-white"
                    >
                        Volver al catálogo
                    </Link>
                </div>
            </div>
        );
    }

    // 3. PRODUCTO CARGADO CORRECTAMENTE
    return (
        <div className="flex min-h-0 flex-1 flex-col bg-transparent selection:bg-cyan-500/30">
            {/* Header / Botón de retroceso */}
            <header className="shrink-0 border-b border-white/5 px-5 py-4 sm:px-10">
                <Link
                    to="/catalog"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-cyan-300"
                >
                    <svg
                        className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10 19l-7-7m0 0l7-7m-7 7h18"
                        />
                    </svg>
                    Volver a productos
                </Link>
            </header>

            <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-6 lg:flex-row lg:items-start lg:gap-12 lg:py-8">
                <div className="w-full overflow-hidden rounded-3xl border border-white/10 bg-app-panel/40 shadow-2xl shadow-black/40 lg:max-w-md xl:max-w-lg">
                    <div className="relative w-full bg-transparent max-h-[50vh] lg:max-h-[65vh]">
                        {product.imagePath && !imageError ? (
                            <img
                                src={product.imagePath}
                                alt={product.name}
                                onError={() => setImageError(true)}
                                className="h-full w-full object-contain object-center transition-transform duration-700 hover:scale-105"
                            />
                        ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-cyan-500/10 px-6 text-center">
                                <span className="mb-4 text-6xl">🖼️</span>
                                <p className="text-lg font-bold text-slate-700">
                                    Imagen no disponible
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-1 flex-col py-4">
                    <h1 className="text-2xl font-black tracking-tight text-white sm:text-4xl lg:leading-tight">
                        {product.name}
                    </h1>

                    <p className="mt-3 bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
                        {formatPrice(product.price)}
                    </p>

                    <div className="mt-5">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                            Descripción
                        </h3>
                        <p className="mt-3 leading-relaxed text-slate-300">
                            {product.description}
                        </p>
                    </div>

                    <Link
                        to={`/store/${product.userId}`}
                        className="mt-6 flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-3 transition-colors hover:bg-white/10"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-500/30 bg-linear-to-br from-purple-500/20 to-cyan-500/20 text-xl shadow-inner">
                                🏪
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Vendedor
                                </p>
                                <p className="font-bold text-white">
                                    Ver todo el catálogo
                                </p>
                            </div>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-cyan-500">
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </div>
                    </Link>
                </div>
            </main>
        </div>
    );
}