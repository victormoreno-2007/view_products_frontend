import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

            navigate("/my-products");
        } catch (error) {
            console.error("Error al crear el producto:", error);
        }
    };

    return (
        <main className="min-h-[calc(100vh-80px)] bg-transparent pb-16 text-white selection:bg-cyan-500/30">
            <header className="relative w-full overflow-hidden border-b border-white/5 bg-transparent px-5 py-20 text-center sm:px-8 lg:px-12">
                <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-full max-w-4xl -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
                <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />

                <div className="relative mx-auto max-w-4xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-md">
                        <span className="flex h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                        <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                            Nuevo Producto
                        </span>
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                        Crear <br className="hidden sm:block" />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                            Producto
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                        Añade la información de tu producto para publicarlo y comenzar a vender.
                    </p>
                </div>
            </header>

            <section className="mx-auto w-full max-w-3xl px-5 pt-16 sm:px-8 lg:px-12">
                <form
                    onSubmit={handleSubmit}
                    className="relative overflow-hidden rounded-[2rem] border border-white/5 bg-[#111827]/50 p-6 shadow-2xl backdrop-blur-xl sm:p-10"
                >
                    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-[90px]" />
                    <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />

                    <div className="relative grid gap-8">
                        <div className="grid gap-3">
                            <label className="text-sm font-semibold text-slate-300">
                                Nombre del producto
                            </label>
                            <input
                                type="text"
                                placeholder="Ej: Camiseta Premium"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-white outline-none transition-all duration-300 placeholder:text-slate-500 hover:border-cyan-500/50 hover:bg-white/10 focus:border-cyan-500 focus:bg-white/10 focus:ring-4 focus:ring-cyan-500/20"
                            />
                        </div>

                        <div className="grid gap-3">
                            <label className="text-sm font-semibold text-slate-300">
                                Descripción
                            </label>
                            <textarea
                                placeholder="Describe las características principales..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-slate-500 hover:border-cyan-500/50 hover:bg-white/10 focus:border-cyan-500 focus:bg-white/10 focus:ring-4 focus:ring-cyan-500/20"
                            />
                        </div>

                        <div className="grid gap-8 lg:grid-cols-2">
                            <div className="grid gap-3">
                                <label className="text-sm font-semibold text-slate-300">
                                    Precio (COP)
                                </label>
                                <input
                                    type="number"
                                    placeholder="Ej: 50000"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-white outline-none transition-all duration-300 placeholder:text-slate-500 hover:border-cyan-500/50 hover:bg-white/10 focus:border-cyan-500 focus:bg-white/10 focus:ring-4 focus:ring-cyan-500/20 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                />
                            </div>

                            <div className="grid gap-3">
                                <label className="text-sm font-semibold text-slate-300">
                                    Imagen del producto
                                </label>
                                <label className="group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-cyan-500/30 bg-cyan-500/5 px-6 py-6 text-center transition-all duration-300 hover:border-cyan-500/60 hover:bg-cyan-500/10 hover:shadow-lg hover:shadow-cyan-500/10">
                                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 transition-transform duration-300 group-hover:scale-110 group-hover:bg-cyan-500/20">
                                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                            <path d="M17 8 12 3 7 8" />
                                            <path d="M12 3v12" />
                                        </svg>
                                    </span>
                                    <span className="text-sm font-semibold text-white">
                                        {image ? "Cambiar imagen" : "Selecciona una imagen"}
                                    </span>
                                    <span className="mt-2 text-xs leading-5 text-slate-400">
                                        JPG, PNG o WEBP
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                        </div>

                        {image && (
                            <div className="flex items-center gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-3.5 text-sm font-medium text-cyan-200">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
                                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 6 9 17l-5-5" />
                                    </svg>
                                </span>
                                <p className="truncate">
                                    {image.name}
                                </p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="mt-4 flex w-full items-center justify-center rounded-xl bg-white px-6 py-4 text-sm font-bold text-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/25 focus:outline-none focus:ring-4 focus:ring-white/20"
                        >
                            Publicar Producto
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}