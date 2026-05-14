import { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";

export function Navbar() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    const [isCopied, setIsCopied] = useState(false);

    const isAuthenticated = Boolean(user);

    const handleShareClick = () => {
        if (user?.id) {
            const storeUrl = `http://localhost:5173/store/${user.id}`;
            navigator.clipboard.writeText(storeUrl);
            
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    return (
        <nav className="sticky top-0 z-50 flex flex-col items-center justify-between gap-4 border-b border-white/10 bg-[#07071A]/95 px-5 py-4 shadow-[0_10px_35px_rgba(0,0,135,0.22)] backdrop-blur-xl sm:flex-row sm:px-6 lg:px-10">
            <div>
                <Link 
                    to='/my-products'  
                    className="text-xl font-black tracking-tight text-white transition duration-300 hover:text-[#2CAAFF]"
                >
                    Mis Productos
                </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
                <Link 
                    to='/my-products' 
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-bold text-[#E4E4DB] shadow-[0_10px_26px_rgba(44,170,255,0.10)] transition duration-300 hover:-translate-y-0.5 hover:border-[#2CAAFF]/40 hover:bg-[#2CAAFF]/10 hover:text-white hover:shadow-[0_14px_34px_rgba(44,170,255,0.18)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/15"
                >
                    Catálogo
                </Link>

                {!isAuthenticated ?(
                    <Link 
                        to='/login'  
                        className="inline-flex items-center justify-center rounded-full border border-[#2CAAFF]/30 bg-[#2CAAFF]/10 px-5 py-2.5 text-sm font-bold text-[#BFEAFF] shadow-[0_10px_26px_rgba(44,170,255,0.12)] transition duration-300 hover:-translate-y-0.5 hover:border-[#2CAAFF]/50 hover:bg-[#2CAAFF]/20 hover:text-white hover:shadow-[0_14px_34px_rgba(44,170,255,0.20)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/15"
                    >
                        Iniciar Sesión
                    </Link>
                ) : (
                    <>
                        <span className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-[#E4E4DB] shadow-[0_10px_26px_rgba(44,170,255,0.08)]">
                            Hola, {user?.firstName}
                        </span>

                        <div className="relative">
                            <button 
                                type="button" 
                                onClick={handleShareClick}
                                title="Copiar enlace de mi tienda"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2CAAFF]/30 bg-[#2CAAFF]/10 px-5 py-2.5 text-sm font-bold text-[#BFEAFF] shadow-[0_10px_26px_rgba(44,170,255,0.12)] transition duration-300 hover:-translate-y-0.5 hover:border-[#2CAAFF]/50 hover:bg-[#2CAAFF]/20 hover:text-white hover:shadow-[0_14px_34px_rgba(44,170,255,0.20)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/15"
                            >
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs">
                                    🔗
                                </span> 
                                Compartir
                            </button>
                            
                            {isCopied && (
                                <span className="absolute -bottom-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#2CAAFF]/30 bg-[#07071A] px-4 py-2 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
                                    ¡Enlace copiado!
                                </span>
                            )}
                        </div>

                        <button 
                            type="button" 
                            onClick={logout}  
                            className="inline-flex items-center justify-center rounded-full border border-red-400/30 bg-red-500/10 px-5 py-2.5 text-sm font-bold text-red-200 shadow-[0_10px_26px_rgba(239,68,68,0.10)] transition duration-300 hover:-translate-y-0.5 hover:border-red-400/50 hover:bg-red-500/20 hover:text-white hover:shadow-[0_14px_34px_rgba(239,68,68,0.18)] focus:outline-none focus:ring-4 focus:ring-red-500/15"
                        >
                            Cerrar Sesión
                        </button>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar;