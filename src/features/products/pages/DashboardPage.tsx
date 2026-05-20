import { useEffect, useState } from "react";
import { deleteProduct, getMyProducts } from "../../products/service/productService";
import type { Product } from "../../../types/Products";
import { ProductCard } from "../../../components/cards/ProductCard";
import { Link } from "react-router-dom";
import { DeleteProductModal } from "../../../components/modals/DeleteProductModal";

export function MyProductspage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const openDeleteModal = (product: Product) => {
        setProductToDelete(product);
    };

    const closeDeleteModal = () => {
        if (isDeleting) return;
        setProductToDelete(null);
    };

    const handleConfirmDelete = async () => {
        if (!productToDelete) return;

        try {
            setIsDeleting(true);

            await deleteProduct(productToDelete.id);

            setProducts((currentProducts) =>
                currentProducts.filter((product) => product.id !== productToDelete.id)
            );

            setProductToDelete(null);
        } catch (error) {
            console.log("Error al eliminar el producto", error);
            alert("No se pudo eliminar el producto");
        } finally {
            setIsDeleting(false);
        }
    };

    useEffect(() => {
        const fetchMyProducts = async () => {
            try {
                setHasError(false);
                const myProducts = await getMyProducts();
                setProducts(myProducts);
            } catch (error) {
                console.log("Error al cargar los productos", error);
                setHasError(true);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMyProducts();
    }, []);

    if (isLoading) {
        return (
            <div className="flex flex-grow flex-col items-center justify-center bg-transparent px-5 py-12">
                <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-3xl border border-white/5 bg-app-panel/80 px-8 py-12 text-center shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
                    <div className="relative flex h-16 w-16 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full bg-cyan-400/20" />
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]" />
                    </div>
                    <div>
                        <p className="animate-pulse text-xl font-bold tracking-tight text-white">
                            Cargando tus productos
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Un momento...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (hasError) {
        return (
            <div className="flex flex-grow flex-col items-center justify-center bg-transparent px-5 py-12">
                <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-red-500/20 bg-app-panel/60 px-8 py-12 text-center backdrop-blur-xl">
                    <p className="text-lg font-bold text-white">No se pudieron cargar tus productos</p>
                    <p className="text-sm text-slate-400">Revisa tu conexión e intenta de nuevo.</p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-cyan-500/20"
                    >
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }

    const hasProducts = products.length > 0;

    return (
        <div className="flex min-h-0 flex-1 flex-col bg-transparent selection:bg-cyan-500/30">
            <header className="shrink-0 border-b border-white/5 px-5 py-8">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                            Mis productos
                        </h1>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                            {hasProducts
                                ? "Estos son los productos publicados en tu tienda."
                                : "Aquí verás los productos que publiques."}
                        </p>
                        {hasProducts && (
                            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300">
                                <span className="font-bold text-white">{products.length}</span>
                                <span>{products.length === 1 ? "producto" : "productos"}</span>
                            </div>
                        )}
                    </div>

                    {hasProducts && (
                        <Link
                            to="/create-product"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-3 text-sm font-bold text-cyan-300 shadow-lg shadow-cyan-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:bg-cyan-500/20 hover:text-white"
                        >
                            <span className="text-lg leading-none">+</span>
                            Agregar producto
                        </Link>
                    )}
                </div>
            </header>

            <section className="flex min-h-0 flex-1 flex-col">
                {!hasProducts ? (
                    <div className="relative flex flex-1 w-full flex-col items-center justify-center border-t border-white/5 bg-app-panel/50 px-6 py-12 text-center backdrop-blur-xl sm:px-10">
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />

                        <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                            <svg
                                className="h-10 w-10 text-slate-400"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden
                            >
                                <path d="m21 8-9-5-9 5 9 5 9-5Z" />
                                <path d="m3 8 9 5 9-5" />
                                <path d="M3 8v8l9 5 9-5V8" />
                            </svg>
                        </div>

                        <h2 className="relative text-2xl font-bold text-white sm:text-3xl">
                            No tienes productos
                        </h2>

                        <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                            Aún no has publicado ningún producto. Cuando agregues uno, aparecerá aquí.
                        </p>

                        <Link
                            to="/create-product"
                            className="relative mt-8 inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/25"
                        >
                            Crear mi primer producto
                        </Link>
                    </div>
                ) : (
                    <div className="w-full px-5 pt-6 pb-8">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    variant="dashboard"
                                    onDelete={openDeleteModal}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </section>

            <DeleteProductModal
                product={productToDelete}
                isDeleting={isDeleting}
                onClose={closeDeleteModal}
                onConfirm={handleConfirmDelete}
            />
        </div>
    );
}

export default MyProductspage;
