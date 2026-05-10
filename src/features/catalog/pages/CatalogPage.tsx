import { useEffect, useState } from "react";
import { getAllProducts, type Product } from "../services/CatalogService";

export function CatalogPage(){
    const [products, setproducts] = useState<Product[]>([]);
    const [isLoading, setisLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getAllProducts(0, 10);

                setproducts(response.products);

                console.log("Productos cargados:", response.products);
                
            } catch (error) {
                console.log("Error al cargar en esta pagina: ", error);
                
            } finally {
                setisLoading(false);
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
                    {products.map((product) => (
                        <article key={product.id}>
                            <h2>{product.name}</h2>
                            <h2>{product.description}</h2>
                            <h2>{product.price}</h2>
                        </article>
                    ))}
                </section>
            )}
        </main>
    )
}
export default CatalogPage;