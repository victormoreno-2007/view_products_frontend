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
            <h1 className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#07071A] px-6 text-center text-2xl font-semibold tracking-tight text-white md:text-3xl">
                cargando tus products...
            </h1>
        );
    }

    return (
        <main className="min-h-[calc(100vh-80px)] bg-[radial-gradient(circle_at_top_left,_rgba(44,170,255,0.18),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(94,58,226,0.22),_transparent_35%),linear-gradient(180deg,_#07071A_0%,_#0B1029_100%)] px-5 py-8 text-[#111827] sm:px-8 lg:px-12">
            <header className="mx-auto flex w-full max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                        Productos
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A0AEC0] sm:text-base">
                        Gestiona y visualiza los productos disponibles en tu tienda.
                    </p>
                </div>

                <Link
                    to="/create-product"
                    className="inline-flex items-center justify-center rounded-full border border-[#2CAAFF]/30 bg-[#2CAAFF]/10 px-6 py-3 text-sm font-black text-[#BFEAFF] shadow-[0_12px_30px_rgba(44,170,255,0.14)] transition duration-300 hover:-translate-y-0.5 hover:border-[#2CAAFF]/50 hover:bg-[#2CAAFF]/20 hover:text-white hover:shadow-[0_14px_34px_rgba(44,170,255,0.20)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/20"
                >
                    + Crear producto
                </Link>
            </header>

            {products.length === 0 ? (
                <section className="grid min-h-[calc(100dvh-260px)] w-full place-items-center">
                    <div className="w-full max-w-xl rounded-3xl border border-dashed border-[#2CAAFF]/40 bg-white/95 px-6 py-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-10">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#2CAAFF]/20 bg-[#2CAAFF]/10 text-3xl font-black text-[#000087] shadow-[0_14px_34px_rgba(44,170,255,0.16)]">
                            +
                        </div>

                        <h2 className="text-2xl font-black tracking-tight text-[#111827] sm:text-3xl">
                            No hay productos disponibles
                        </h2>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#4B5563] sm:text-base">
                            Crea tu primer producto para empezar a construir tu vitrina.
                        </p>

                        <Link
                            to="/create-product"
                            className="mt-7 inline-flex items-center justify-center rounded-full border border-[#2CAAFF]/30 bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF] px-7 py-3.5 text-sm font-black text-white shadow-[0_16px_40px_rgba(44,170,255,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_48px_rgba(44,170,255,0.36)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/25"
                        >
                            Crear mi primer producto
                        </Link>
                    </div>
                </section>
            ) : (
                <section className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onDelete={openDeleteModal}
                    />
                ))}
            </section>
            )}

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