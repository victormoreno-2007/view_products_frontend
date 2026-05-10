import { useEffect, useState } from "react";
import { getAllProducts } from "../services/CatalogService";
import { ProductCard } from "../../../components/cards/ProductCard";
import type { Product } from "../../../types/Products";

export function CatalogPage(){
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
        }
        fetchProducts();
    }, [])
    if (isLoading) {
        return <h1>Cargando Productos...</h1>
    }
    return (
        <main>
            <h1>Catálogo de Productos</h1>

            {products.length === 0 ?(
                <p>No hay productos disponibles</p>
            ) : (
                <section>
                    {products.map((currentproducto) => (
                        <ProductCard 
                        key={currentproducto.id}
                        product={currentproducto}
                        />
                    ))}
                </section>
            )}
        </main>
    )
}
export default CatalogPage;