import { Link } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";

export function Navbar() {
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    const isAuthenticated = Boolean(user);

    return (
        <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-md">
            <div>
                <Link to='/'  className="text-xl font-bold text-gray-900">Mis Productos</Link>

            </div>
            <div className="flex items-center gap-6">
                <Link to='/catalog' className="text-sm font-medium text-gray-700 hover:text-blue-600">Catálogo</Link>
                {!isAuthenticated ?(
                    <Link to='/login'  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Iniciar Sesión</Link>
                ) : (
                    <>
                        <span  className="text-sm text-gray-700">Hola, {user?.firstName}</span>

                        <Link to={'/my-products'} className="text-sm font-medium text-gray-700 hover:text-blue-600">Productos</Link>

                        <button type="button" onClick={logout}  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
                            Cerrar Sesión
                        </button>

                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar;