import { useState, type ComponentPropsWithoutRef } from "react"
import CustomInput from "../inputs/CustomInput";
import loginUser from "../../features/auth/service/authService";
import useAuthStore from "../../store/useAuthStore";
import { jwtDecode } from "jwt-decode";
import type { User, UserRole } from "../../types/User";
import { useNavigate } from "react-router-dom";

type FormSubmitHandler = NonNullable<ComponentPropsWithoutRef<"form">["onSubmit"]>;

interface DecodedToken {
  userId: string;
  userName: string;
  userRole: UserRole;
  sub: string;
}

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null> (null);

    const { setAuth } = useAuthStore();

    const navigate = useNavigate();

    const handleSubmit: FormSubmitHandler = async (event) => {
        event.preventDefault();

        if (!email || !password) {
            setErrorMsg("Por favor, completa todos los campos.")
            return;
        }
        try {
            setIsLoading(true);
            setErrorMsg(null);

            const response = await loginUser({
                email,
                password
            });

            console.log(response);
            

            const token = response.token;

            const decoded = jwtDecode<DecodedToken>(token);

            const user: User = {
                id: decoded.userId,
                firstName: decoded.userName,
                lastName: "",
                email: decoded.sub,
                role: decoded.userRole,
            };

            setAuth(user, token);

            navigate("/my-products");

        } catch (error) {
            console.log("Credenciales Incorrectas o error de red", error)
        }
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-3xl border border-white/10 bg-[#07071A]/90 p-6 shadow-[0_24px_80px_rgba(0,0,135,0.32)] backdrop-blur-xl sm:p-8 [&_input]:w-full [&_input]:rounded-2xl [&_input]:border [&_input]:border-white/10 [&_input]:bg-white/10 [&_input]:px-5 [&_input]:py-3.5 [&_input]:text-sm [&_input]:font-medium [&_input]:text-white [&_input]:outline-none [&_input]:transition [&_input]:duration-300 [&_input]:placeholder:text-[#A0AEC0] [&_input]:focus:border-[#2CAAFF] [&_input]:focus:bg-white/15 [&_input]:focus:shadow-[0_0_0_4px_rgba(44,170,255,0.12)]"
        >
            <div className="mb-2 text-center">
                <h2 className="text-2xl font-black tracking-tight text-white">Bienvenido de vuelta</h2>
                <p className="mt-2 text-sm text-[#A0AEC0]">Ingresa a tu panel de control</p>
            </div>

            {errorMsg && (
                <div className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-200 shadow-[0_10px_26px_rgba(239,68,68,0.12)] animate-in fade-in slide-in-from-top-2 duration-300">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-xs">
                        !
                    </span>
                    <p>{errorMsg}</p>
                </div>
            )}

            <div className="flex flex-col gap-4">
                <CustomInput 
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
                <CustomInput
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
            </div>

            <button 
                type="submit" 
                disabled={isLoading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF] px-5 py-3.5 text-sm font-bold text-white shadow-[0_16px_40px_rgba(44,170,255,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(44,170,255,0.42)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/25 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
                {isLoading ? (
                    <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                        <span>Autenticando...</span>
                    </>
                ) : (
                    "Iniciar sesión"
                )}
            </button>
        </form>
    );
}

export default LoginForm;