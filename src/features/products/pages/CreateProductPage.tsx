import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createProduct } from "../service/productService";

export function CreateProductFormStructure() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState<File | null>(null);

    const navigate = useNavigate();

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            setImage(files[0]);
        }
    };

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name || !description || !price || !image) {
            alert("Todos los campos son obligatorios");
            return;
        }

        try {
            await createProduct({
                name,
                description,
                price: Number(price),
                image,
            });

            navigate("/");
        } catch (error) {
            console.error("Error al crear el producto:", error);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-white outline-none transition placeholder:text-slate-500 hover:border-cyan-500/50 hover:bg-white/10 focus:border-cyan-500 focus:bg-white/10 focus:ring-4 focus:ring-cyan-500/20";

    return (
        <div className="flex min-h-0 flex-1 flex-col bg-transparent selection:bg-cyan-500/30">
            <header className="shrink-0 border-b border-white/5 px-5 py-8">
                <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Crear producto</h1>
                <p className="mt-3 text-sm text-slate-400 sm:text-base">
                    Completa los datos para publicarlo en tu tienda.
                </p>
            </header>

            <section className="flex min-h-0 flex-1 flex-col px-5 py-8">
                <form
                    onSubmit={handleSubmit}
                    className="flex w-full flex-1 flex-col rounded-2xl border border-white/5 bg-app-panel/50 p-6 sm:p-8"
                >
                    <div className="grid flex-1 gap-6">
                        <div className="grid gap-2">
                            <label className="text-sm font-semibold text-slate-300">Nombre</label>
                            <input
                                type="text"
                                placeholder="Ej: Camiseta Premium"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-semibold text-slate-300">Descripción</label>
                            <textarea
                                placeholder="Describe tu producto..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                className={`${inputClass} resize-none`}
                            />
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <label className="text-sm font-semibold text-slate-300">Precio (COP)</label>
                                <input
                                    type="number"
                                    placeholder="Ej: 50000"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className={`${inputClass} [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
                                />
                            </div>

                            <div className="grid gap-2">
                                <label className="text-sm font-semibold text-slate-300">Imagen</label>
                                <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-cyan-500/30 bg-cyan-500/5 px-6 py-8 text-center transition hover:border-cyan-500/50 hover:bg-cyan-500/10">
                                    <span className="text-sm font-semibold text-white">
                                        {image ? "Cambiar imagen" : "Seleccionar imagen"}
                                    </span>
                                    <span className="mt-1 text-xs text-slate-400">JPG, PNG o WEBP</span>
                                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                                </label>
                            </div>
                        </div>

                        {image && (
                            <p className="truncate rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200">
                                {image.name}
                            </p>
                        )}

                        <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                            <button
                                type="submit"
                                className="flex-1 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-cyan-500/25"
                            >
                                Publicar producto
                            </button>
                            <Link
                                to="/"
                                className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
                            >
                                Cancelar
                            </Link>
                        </div>
                    </div>
                </form>
            </section>
        </div>
    );
}
