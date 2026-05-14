import { useState } from "react";
import type { Product } from "../../types/Products";

interface ProductCardsProps {
    product: Product;
    onDelete?: (product: Product) => void;
}

export function ProductCard({ product, onDelete }: ProductCardsProps) {
    const [imageError, setImageError] = useState(false);

    return ( 
        <article className="group flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2CAAFF]/50 hover:shadow-[0_24px_70px_rgba(44,170,255,0.22)]">
            
            <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                {product.imagePath && !imageError ? (
                    <img
                        src={product.imagePath}
                        alt={product.name}
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2CAAFF]/10 text-2xl">
                            🖼️
                        </div>

                        <p className="text-sm font-bold text-[#111827]">
                            Imagen no disponible
                        </p>

                        <p className="mt-1 text-xs text-[#4B5563]">
                            Revisa la URL del producto
                        </p>
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h2 className="mb-3 line-clamp-2 text-xl font-extrabold tracking-tight text-[#111827] transition-colors duration-300 group-hover:text-[#000087]">
                    {product.name}
                </h2>

                <p className="mb-6 line-clamp-3 text-sm leading-6 text-[#4B5563]">
                    {product.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex rounded-full bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF] px-4 py-2 text-sm font-bold text-white shadow-[0_12px_28px_rgba(44,170,255,0.25)]">
                        {product.price}
                    </span>

                    {onDelete && (
                        <button
                            type="button"
                            onClick={() => onDelete(product)}
                            className="inline-flex items-center justify-center rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-600 transition duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:text-white hover:shadow-[0_14px_34px_rgba(239,68,68,0.22)]"
                        >
                            Eliminar
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}