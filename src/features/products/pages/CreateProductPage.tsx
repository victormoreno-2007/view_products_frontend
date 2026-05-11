import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../service/productService";

export function CreateProductFormStructure(){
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
                image
            });
            navigate("/my-products");
        } catch (error) {
            console.error("Error al crear el producto:", error);
        }
    };

    return (
        <main className="min-h-[calc(100dvh-76px)] overflow-x-hidden bg-[radial-gradient(circle_at_top_right,_rgba(94,58,226,0.20),_transparent_34%),linear-gradient(180deg,_#07071A_0%,_#0B1029_100%)] px-5 py-10 text-white sm:px-8 lg:px-12">
            <section className="mx-auto grid w-full max-w-3xl gap-8">
                <header className="text-center">
                    <span className="inline-flex rounded-full border border-[#2CAAFF]/25 bg-[#2CAAFF]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#BFEAFF] shadow-[0_10px_26px_rgba(44,170,255,0.10)]">
                        Nuevo producto
                    </span>

                    <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
                        Crear producto
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#A0AEC0] sm:text-base">
                        Agrega la información principal de tu producto para publicarlo dentro de tu vitrina.
                    </p>
                </header>

                <form 
                    onSubmit={handleSubmit}
                    className="mx-auto w-full rounded-3xl border border-white/10 bg-white/[0.07] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.30)] backdrop-blur-xl sm:p-8"
                >
                    <div className="grid gap-6">
                        <div className="grid gap-2">
                            <label className="text-sm font-bold text-[#E4E4DB]">
                                Nombre del producto
                            </label>

                            <input
                                type="text"
                                placeholder="Ej: Camiseta premium"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 text-sm font-medium text-white outline-none transition duration-300 placeholder:text-[#A0AEC0] hover:border-[#2CAAFF]/50 focus:border-[#2CAAFF] focus:bg-white/15 focus:ring-4 focus:ring-[#2CAAFF]/15"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-bold text-[#E4E4DB]">
                                Descripción
                            </label>

                            <textarea
                                placeholder="Describe brevemente el producto"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={5}
                                className="w-full resize-none rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 text-sm font-medium leading-6 text-white outline-none transition duration-300 placeholder:text-[#A0AEC0] hover:border-[#2CAAFF]/50 focus:border-[#2CAAFF] focus:bg-white/15 focus:ring-4 focus:ring-[#2CAAFF]/15"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-bold text-[#E4E4DB]">
                                Precio
                            </label>

                            <input
                                type="number"
                                placeholder="Ej: 50000"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 text-sm font-medium text-white outline-none transition duration-300 placeholder:text-[#A0AEC0] hover:border-[#2CAAFF]/50 focus:border-[#2CAAFF] focus:bg-white/15 focus:ring-4 focus:ring-[#2CAAFF]/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label className="text-sm font-bold text-[#E4E4DB]">
                                Imagen del producto
                            </label>

                            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#2CAAFF]/40 bg-[#2CAAFF]/10 px-5 py-8 text-center transition duration-300 hover:border-[#2CAAFF]/70 hover:bg-[#2CAAFF]/15">
                                <span className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl">
                                    📷
                                </span>

                                <span className="text-sm font-bold text-white">
                                    Selecciona una imagen
                                </span>

                                <span className="mt-1 text-xs text-[#A0AEC0]">
                                    Formatos recomendados: JPG, PNG o WEBP
                                </span>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>

                            {image && (
                                <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-[#BFEAFF]">
                                    Imagen seleccionada: {image.name}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="mt-2 inline-flex w-full items-center justify-center rounded-2xl border border-[#2CAAFF]/30 bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF] px-6 py-3.5 text-sm font-black text-white shadow-[0_16px_40px_rgba(44,170,255,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_48px_rgba(44,170,255,0.32)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/25"
                        >
                            Crear producto
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}