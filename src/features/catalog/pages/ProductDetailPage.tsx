import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../../../types/Products";
import { getProductById } from "../services/CatalogService";

export function ProductDetailPage() {
    const {id} = useParams<{id:string}>();

    const [product, setProduct] = useState<Product | null>(null); 

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    const [quantity, setQuantity] = useState<number>(1);

    useEffect (() => {
        const fetchProduct = async() => {
            if (!id) return;  

            setIsLoading(true);
            setError(null);

            try {
                const fetchedProduct = await getProductById(id);
                setProduct(fetchedProduct);
            } catch (error) {
                setError("Producto no encontrado o no disponible en este momento.")
            }finally{
                setIsLoading(false);
            }
        };
        fetchProduct();
    },[id]);

    if (isLoading) {
        return <div className="flex h-screen">
            <p>Cargando producto...</p>
        </div>
    }

    if(error) {
        return <div className="flex h-screen">
            <p>Producto no encontrado</p>
        </div>
    }

    if (!product) {
        return <div>
            No se pudo cargar la informacion del producto.
        </div>
    }

    return ( 
        <div className="flex h-screen">
            <h1>{product.name}</h1>
            <img src={product.imagePath} alt={product.name} />
            <p>{product.description}</p>
            <p>{product.price}</p>
            <button onClick={() => setQuantity(quantity + 1)}>Sumar</button>
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>Restar</button>
            <button>Agregar al carrito</button>
        </div> 
    )
    

}