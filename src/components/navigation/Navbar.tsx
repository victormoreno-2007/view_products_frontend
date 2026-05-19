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
        <nav className="sticky top-0 z-50 flex flex-col items-center justify-between gap-4 border-b border-white/5 bg-[#070B14]/60 px-5 py-4 shadow-lg shadow-black/20 backdrop-blur-xl sm:flex-row sm:px-6 lg:px-10">
            <div>
                <Link 
                    to='/my-products'  
                    className="text-xl font-extrabold tracking-tight text-white transition duration-300 hover:text-cyan-400"
                >
                    Mis Productos
                </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
                <Link 
                    to='/my-products' 
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-300 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-white hover:shadow-lg hover:shadow-cyan-500/20 focus:outline-none focus:ring-4 focus:ring-cyan-500/20"
                >
                    Catálogo
                </Link>

                {!isAuthenticated ?(
                    <Link 
                        to='/login'  
                        className="inline-flex items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-bold text-cyan-300 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/50 hover:bg-cyan-500/20 hover:text-white hover:shadow-lg hover:shadow-cyan-500/20 focus:outline-none focus:ring-4 focus:ring-cyan-500/20"
                    >
                        Iniciar Sesión
                    </Link>
                ) : (
                    <>
                        <span className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-300 shadow-sm">
                            Hola, {user?.firstName}
                        </span>

                        <div className="relative">
                            <button 
                                type="button" 
                                onClick={handleShareClick}
                                title="Copiar enlace de mi tienda"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-5 py-2.5 text-sm font-bold text-purple-300 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/50 hover:bg-purple-500/20 hover:text-white hover:shadow-lg hover:shadow-purple-500/20 focus:outline-none focus:ring-4 focus:ring-purple-500/20"
                            >
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[10px]">
                                    🔗
                                </span> 
                                Compartir
                            </button>
                            
                            {isCopied && (
                                <span className="absolute -bottom-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-xl border border-cyan-500/30 bg-[#0B0F19] px-4 py-2 text-xs font-bold text-white shadow-xl shadow-black/50">
                                    ¡Enlace copiado!
                                </span>
                            )}
                        </div>

                        <button 
                            type="button" 
                            onClick={logout}  
                            className="inline-flex items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-2.5 text-sm font-bold text-red-400 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500/40 hover:bg-red-500/20 hover:text-white hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-4 focus:ring-red-500/20"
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