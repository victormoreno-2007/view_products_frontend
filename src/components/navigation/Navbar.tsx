import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";
import { useStoreView } from "../../hooks/useStoreView";

export function Navbar() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);
    const { isCustomerStoreView, isOwnStore } = useStoreView();

    const [isCopied, setIsCopied] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const isAuthenticated = Boolean(user);
    const userInitial = (user?.firstName?.[0] ?? user?.email?.[0] ?? "?").toUpperCase();
    const showOwnerActions = isAuthenticated && !isCustomerStoreView;

    const handleShareClick = () => {
        if (user?.id) {
            const storeUrl = `${window.location.origin}/store/${user.id}`;
            navigator.clipboard.writeText(storeUrl);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const brand = isCustomerStoreView ? (
        <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-purple-600 text-sm font-black text-white shadow-lg shadow-cyan-500/20">
                🛍️
            </span>
            <span className="text-lg font-extrabold tracking-tight text-white">Tienda en línea</span>
        </div>
    ) : (
        <Link to="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-cyan-400 to-purple-600 text-sm font-black text-white shadow-lg shadow-cyan-500/20 transition group-hover:scale-105">
                MP
            </span>
            <span className="text-lg font-extrabold tracking-tight text-white transition group-hover:text-cyan-300">
                Mis Productos
            </span>
        </Link>
    );

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/6 bg-app-surface/50 px-5 py-3 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="flex w-full items-center justify-between gap-4">
                {brand}

                {showOwnerActions && (
                    <div className="flex items-center gap-2 sm:gap-3">
                        <Link
                            to="/catalog"
                            className="hidden rounded-lg border border-white/10 bg-white/4 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-white sm:inline-flex"
                        >
                            Catálogo
                        </Link>

                        <div className="relative">
                            <button
                                type="button"
                                onClick={handleShareClick}
                                title="Copiar enlace de mi tienda"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-200 transition hover:border-purple-400/50 hover:bg-purple-500/20 hover:text-white"
                            >
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" />
                                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" />
                                </svg>
                            </button>
                            {isCopied && (
                                <span className="absolute -bottom-9 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg border border-cyan-500/30 bg-app-surface px-3 py-1 text-[11px] font-semibold text-white shadow-lg">
                                    ¡Copiado!
                                </span>
                            )}
                        </div>

                        <div className="relative" ref={menuRef}>
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen((open) => !open)}
                                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan-400/40 bg-linear-to-br from-cyan-500/30 to-purple-600/40 text-sm font-bold text-white shadow-md shadow-cyan-500/20 transition hover:border-cyan-300/60 hover:shadow-cyan-500/30"
                                aria-expanded={isMenuOpen}
                                aria-haspopup="menu"
                            >
                                {userInitial}
                            </button>

                            {isMenuOpen && (
                                <div
                                    role="menu"
                                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-app-panel/95 py-1 shadow-2xl shadow-black/40 backdrop-blur-xl"
                                >
                                    <div className="border-b border-white/10 px-4 py-3">
                                        <p className="truncate text-sm font-semibold text-white">{user?.firstName}</p>
                                        <p className="truncate text-xs text-slate-400">{user?.email}</p>
                                    </div>
                                    {isOwnStore && (
                                        <Link
                                            to="/"
                                            role="menuitem"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="block w-full px-4 py-2.5 text-left text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
                                        >
                                            Panel de vendedor
                                        </Link>
                                    )}
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            logout();
                                        }}
                                        className="w-full px-4 py-2.5 text-left text-sm font-semibold text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                                    >
                                        Cerrar sesión
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {showOwnerActions === false && !isCustomerStoreView && !isAuthenticated && (
                    <Link
                        to="/login"
                        className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-sm font-bold text-cyan-200 transition hover:bg-cyan-500/25 hover:text-white"
                    >
                        Iniciar sesión
                    </Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
