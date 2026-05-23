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
        : "group flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2CAAFF]/50 hover:shadow-[0_24px_70px_rgba(44,170,255,0.22)]";

    const imageWrapperClass = isDashboard
        ? "relative h-52 w-full overflow-hidden bg-app-surface/80"
        : "relative h-56 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200";

    const titleClass = isDashboard
        ? "mb-3 line-clamp-2 text-xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-300"
        : "mb-3 line-clamp-2 text-xl font-extrabold tracking-tight text-[#111827] transition-colors duration-300 group-hover:text-[#000087]";

    const descriptionClass = isDashboard
        ? "mb-6 line-clamp-3 text-sm leading-6 text-slate-400"
        : "mb-6 line-clamp-3 text-sm leading-6 text-[#4B5563]";

    const deleteButtonClass = isDashboard
        ? "inline-flex items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-400 transition duration-300 hover:-translate-y-0.5 hover:border-red-500/50 hover:bg-red-500/20 hover:text-white hover:shadow-lg hover:shadow-red-500/20"
        : "inline-flex items-center justify-center rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-600 transition duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:text-white hover:shadow-[0_14px_34px_rgba(239,68,68,0.22)]";

    return (
        <article className={articleClass}>
            <div className={imageWrapperClass}>
                {product.imagePath && !imageError ? (
                    <img
                        src={product.imagePath}
                        alt={product.name}
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <div className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${isDashboard ? "border border-white/10 bg-white/5" : "bg-[#2CAAFF]/10"}`}>
                            🖼️
                        </div>

                        <p className={`text-sm font-bold ${isDashboard ? "text-slate-300" : "text-app-panel"}`}>
                            Imagen no disponible
                        </p>

                        <p className={`mt-1 text-xs ${isDashboard ? "text-slate-500" : "text-[#4B5563]"}`}>
                            Sin imagen cargada
                        </p>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h2 className={titleClass}>{product.name}</h2>

                <p className={descriptionClass}>{product.description}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex rounded-full bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-cyan-500/20">
                        {formatPrice(product.price)}
                    </span>

                    {onDelete && (
                        <button
                            type="button"
                            onClick={() => onDelete(product)}
                            className={deleteButtonClass}
                        >
                            Eliminar
                        </button>
                    )}
                    <Link to={`/producto/${product.id}`} >Ver producto</Link>
                </div>
            </div>
        </article>
    );
}