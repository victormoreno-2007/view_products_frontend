import type { Product } from "../../types/Products";

interface ProductCardsProps {
    product: Product;
}

export function ProductCard({product}: ProductCardsProps){
    return ( 
        <article className="border p-4 shadow-md rounded-lg">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <span>{product.price}</span>
        </article>
    )
}