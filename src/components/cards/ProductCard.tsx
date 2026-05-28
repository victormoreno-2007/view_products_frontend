import { useState } from "react";
import type { Product } from "../../types/Products";
import { Link } from "react-router-dom";

interface ProductCardsProps {
    product: Product;
    onDelete?: (product: Product) => void;
    variant?: "catalog" | "dashboard";
}

function formatPrice(price: number) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(price);
}

export function ProductCard({ product, onDelete, variant = "catalog" }: ProductCardsProps) {
    const [imageError, setImageError] = useState(false);
    const isDashboard = variant === "dashboard";

    const articleClass = isDashboard
        ? "group flex h-full min-h-[400px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-app-panel/60 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-cyan-500/10"
        : "group flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-app-panel/60 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#2CAAFF]/50 hover:shadow-[#2CAAFF]/10";

    const imageWrapperClass = isDashboard
        ? "relative h-52 w-full overflow-hidden bg-transparent"
        : "relative h-56 w-full overflow-hidden bg-transparent";

    const titleClass = isDashboard
        ? "mb-3 line-clamp-2 text-xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-300"
        : "mb-3 line-clamp-2 text-xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-[#2CAAFF]";

    const descriptionClass = isDashboard
        ? "mb-6 line-clamp-3 text-sm leading-6 text-slate-400"
        : "mb-6 line-clamp-3 text-sm leading-6 text-slate-400";

    const actionBtnBase =
        "inline-flex w-full items-center justify-center rounded-xl px-3 py-2.5 text-xs font-bold transition duration-300 hover:-translate-y-0.5 sm:text-sm";

    return (
        <article className={articleClass}>
            <div className={imageWrapperClass}>
                {product.imagePath && !imageError ? (
                    <img
                        src={product.imagePath}
                        alt={product.name}
                        onError={() => setImageError(true)}
                        className="h-full w-full object-contain object-center transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl border border-white/10 bg-white/5">
                            🖼️
                        </div>

                        <p className="text-sm font-bold text-slate-300">
                            Imagen no disponible
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Sin imagen cargada
                        </p>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h2 className={titleClass}>{product.name}</h2>

                <p className={descriptionClass}>{product.description}</p>

                <div className="mt-auto flex flex-col gap-4">
                    <span className="inline-flex w-fit rounded-full bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-cyan-500/20">
                        {formatPrice(product.price)}
                    </span>

                    {isDashboard ? (
                        <div className="flex flex-col gap-2">
                            <Link
                                to={`/producto/${product.id}`}
                                className={`${actionBtnBase} border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:border-cyan-500/50 hover:bg-cyan-500/20 hover:text-white hover:shadow-lg hover:shadow-cyan-500/20`}
                            >
                                Ver producto
                            </Link>
                            <div className="grid grid-cols-2 gap-2">
                                <Link
                                    to={`/edit-product/${product.id}`}
                                    className={`${actionBtnBase} border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:border-purple-500/50 hover:bg-purple-500/20 hover:text-white hover:shadow-lg hover:shadow-purple-500/20`}
                                >
                                    Editar
                                </Link>
                                {onDelete && (
                                    <button
                                        type="button"
                                        onClick={() => onDelete(product)}
                                        className={`${actionBtnBase} border border-red-500/30 bg-red-500/10 text-red-400 hover:border-red-500/50 hover:bg-red-500/20 hover:text-white hover:shadow-lg hover:shadow-red-500/20`}
                                    >
                                        Eliminar
                                    </button>
                                )}
                            </div>
                        </div>
                    ) : (
                        <Link
                            to={`/producto/${product.id}`}
                            className={`${actionBtnBase} border border-[#2CAAFF]/30 bg-[#2CAAFF]/10 text-[#2CAAFF] hover:bg-[#2CAAFF] hover:text-white hover:shadow-[0_14px_34px_rgba(44,170,255,0.22)]`}
                        >
                            Ver producto
                        </Link>
                    )}
                </div>
            </div>
        </article>
    );
}