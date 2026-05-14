import type { Product } from "../../types/Products";

interface DeleteProductModalProps {
    product: Product | null;
    isDeleting: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export function DeleteProductModal({
    product,
    isDeleting,
    onClose,
    onConfirm,
}: DeleteProductModalProps) {
    if (!product) return null ;

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0B1029] p-6 text-white shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-red-400/30 bg-red-500/10 text-3xl shadow-[0_16px_40px_rgba(239,68,68,0.18)]">
                    !
                </div>

                <h2 className="text-center text-2xl font-black tracking-tight">
                    Eliminar producto
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-[#A0AEC0]">
                    ¿Estás seguro de que quieres eliminar el producto{" "}
                    <span className="font-bold text-white">
                        {product.name}
                    </span>
                    ? Esta acción no se puede deshacer.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isDeleting}
                        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-[#E4E4DB] transition duration-300 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="inline-flex items-center justify-center rounded-full border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm font-bold text-red-200 shadow-[0_12px_30px_rgba(239,68,68,0.14)] transition duration-300 hover:-translate-y-0.5 hover:bg-red-500 hover:text-white hover:shadow-[0_16px_40px_rgba(239,68,68,0.24)] disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-60"
                    >
                        {isDeleting ? "Eliminando..." : "Sí, eliminar"}
                    </button>
                </div>
            </div>
        </div>
    );
}