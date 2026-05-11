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

    const { setAuth } = useAuthStore();

    const navigate = useNavigate();

    const handleSubmit: FormSubmitHandler = async (event) => {
        event.preventDefault();

        try {
            const response = await loginUser({
                email,
                password
            });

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

            <button 
                type="submit" 
                className="mt-2 w-full rounded-2xl bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF] px-5 py-3.5 text-sm font-bold text-white shadow-[0_16px_40px_rgba(44,170,255,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(44,170,255,0.42)] focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/25"
            >
                Iniciar sesión
            </button>
        </form>
    );
}

export default LoginForm;