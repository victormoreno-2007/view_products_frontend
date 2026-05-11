import type { Product } from "../../types/Products";

interface ProductCardsProps {
    product: Product;
}

export function ProductCard({product}: ProductCardsProps){
    return ( 
        <article className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2CAAFF]/50 hover:shadow-[0_24px_70px_rgba(44,170,255,0.18)]">
            <h2 className="mb-3 text-xl font-extrabold tracking-tight text-[#111827] transition-colors duration-300 group-hover:text-[#000087]">
                {product.name}
            </h2>

            <p className="mb-6 line-clamp-3 text-sm leading-6 text-[#4B5563]">
                {product.description}
            </p>

            <span className="inline-flex rounded-full bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF] px-4 py-2 text-sm font-bold text-white shadow-[0_12px_28px_rgba(44,170,255,0.25)]">
                {product.price}
            </span>
        </article>
    )
}