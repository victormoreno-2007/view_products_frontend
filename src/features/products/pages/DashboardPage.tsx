import { useEffect, useState } from "react";
import { deleteProduct, getMyProducts } from "../../products/service/productService";
import type { Product } from "../../../types/Products";
import { ProductCard } from "../../../components/cards/ProductCard";
import { Link } from "react-router-dom";
import { DeleteProductModal } from "../../../components/modals/DeleteProductModal";

export function MyProductspage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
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
                const myProducts = await getMyProducts();

                setProducts(myProducts);

                console.log("Productos ", myProducts);

            } catch (error) {
                console.log("Error al cargas los productos");

            } finally {
                setIsLoading(false);
            }
        };
        fetchMyProducts();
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
                            Cargando inventario
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Estamos preparando tus productos registrados...
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[calc(100vh-80px)] bg-transparent pb-16 selection:bg-cyan-500/30">
            {/* CABECERA PREMIUM */}
            <header className="relative w-full overflow-hidden border-b border-white/5 bg-transparent px-5 py-16 sm:px-8 lg:px-12">
                <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-full max-w-4xl -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
                <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

                <div className="relative mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md">
                            <span className="flex h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                                Panel Privado
                            </span>
                        </div>

                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                            Mis Productos
                        </h1>

                        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                            Gestiona y visualiza los productos disponibles en tu tienda personal.
                        </p>
                    </div>

                    <Link
                        to="/create-product"
                        className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white text-slate-900 px-6 py-3.5 text-sm font-bold shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/25 focus:outline-none focus:ring-4 focus:ring-white/20"
                    >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white text-xs transition-transform group-hover:rotate-90">
                            +
                        </span>
                        Crear nuevo producto
                    </Link>
                </div>
            </header>

            <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 lg:px-12">
                {products.length === 0 ? (
                    /* ESTADO VACÍO */
                    <section className="relative flex min-h-[45vh] w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/5 bg-[#111827]/50 px-6 py-16 text-center shadow-2xl backdrop-blur-xl sm:px-10">
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />
                        
                        <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-inner">
                            <svg className="h-10 w-10 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m21 8-9-5-9 5 9 5 9-5Z" />
                                <path d="m3 8 9 5 9-5" />
                                <path d="M3 8v8l9 5 9-5V8" />
                                <path d="M12 13v8" />
                            </svg>
                        </div>

                        <h2 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            Tu vitrina está vacía
                        </h2>

                        <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                            Aún no tienes productos registrados. Crea tu primer artículo para empezar a mostrar tu inventario al mundo.
                        </p>

                        <Link
                            to="/create-product"
                            className="relative mt-8 inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/25 focus:outline-none focus:ring-4 focus:ring-white/20"
                        >
                            Crear mi primer producto
                        </Link>
                    </section>
                ) : (
                    /* GRID DE PRODUCTOS */
                    <section className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onDelete={openDeleteModal}
                            />
                        ))}
                    </section>
                )}
            </div>

            <DeleteProductModal
                product={productToDelete}
                isDeleting={isDeleting}
                onClose={closeDeleteModal}
                onConfirm={handleConfirmDelete}
            />
        </main>
    );
}

export default MyProductspage;