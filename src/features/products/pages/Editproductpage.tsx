import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../../catalog/services/CatalogService";
import { updateProduct } from "../service/productService";

const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white outline-none transition placeholder:text-slate-500 hover:border-cyan-500/50 hover:bg-white/10 focus:border-cyan-500 focus:bg-white/10 focus:ring-4 focus:ring-cyan-500/20";

export function Editproduct() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [imagePath, setImagePath] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) {
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                const data = await getProductById(id);

                setName(data.name);
                setDescription(data.description);
                setPrice(data.price.toString());
                setImagePath(data.imagePath);
            } catch (error) {
                console.error("Error cargando el producto", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name || !price || !id) {
            alert("Nombre y precio son obligatorios");
            return;
        }

        try {
            setIsSaving(true);
            await updateProduct(id,
                {
                    name,
                    description,
                    price: Number(price),
                    imagePath,
                }
            )
            navigate("/");
        } catch (error) {
            console.error("Error al actualizar el producto:", error);
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-1 items-center justify-center px-5 py-12">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500/20 border-t-cyan-400" />
            </div>
        );
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col bg-transparent selection:bg-cyan-500/30 overflow-hidden">
            <header className="shrink-0 border-b border-white/5 px-6 py-6 sm:px-8">
                <h1 className="text-2xl font-extrabold text-white sm:text-3xl font-display">Editar producto</h1>
                <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
                    Actualiza la información de tu publicación en tiempo real.
                </p>
            </header>

            <section className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
                <div className="mx-auto w-full max-w-4xl">
                    <form onSubmit={handleSubmit} className="w-full">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                            {/* Left Column: Image Preview */}
                            <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-app-panel/40 p-5 backdrop-blur-xl md:col-span-5">
                                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Vista previa del producto</span>
                                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 flex items-center justify-center">
                                    {imagePath ? (
                                        <img
                                            src={imagePath}
                                            alt={name || "Vista previa"}
                                            className="h-full w-full object-contain p-4 transition-transform duration-500 hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center gap-2 text-slate-500">
                                            <span className="text-4xl">🖼️</span>
                                            <span className="text-xs">Sin imagen cargada</span>
                                        </div>
                                    )}
                                </div>
                                <div className="mt-2 border-t border-white/5 pt-4">
                                    <h3 className="line-clamp-1 text-base font-bold text-white transition-colors duration-300 hover:text-cyan-300">
                                        {name || "Nombre del producto"}
                                    </h3>
                                    <p className="mt-1 text-sm font-semibold text-cyan-400">
                                        {price ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(Number(price)) : "$ 0"}
                                    </p>
                                </div>
                            </div>

                            {/* Right Column: Form Inputs */}
                            <div className="flex flex-col gap-5 rounded-2xl border border-white/5 bg-app-panel/40 p-6 md:col-span-7">
                                <div className="grid gap-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Nombre del producto</label>
                                    <input
                                        type="text"
                                        placeholder="Ej: Taladro Percutor"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="grid gap-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Precio (COP)</label>
                                    <input
                                        type="number"
                                        placeholder="Ej: 150000"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        className={`${inputClass} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
                                    />
                                </div>

                                <div className="grid gap-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Descripción</label>
                                    <textarea
                                        placeholder="Describe las características principales..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        rows={4}
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>

                                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                                    <button
                                        type="submit"
                                        disabled={isSaving}
                                        className="flex-1 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-lg shadow-white/10 transition hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                                    >
                                        {isSaving ? "Guardando..." : "Guardar cambios"}
                                    </button>
                                    <Link
                                        to="/"
                                        className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
                                    >
                                        Cancelar
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default Editproduct;
