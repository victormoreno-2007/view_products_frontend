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

    
}