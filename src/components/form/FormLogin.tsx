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
        <form onSubmit={handleSubmit} >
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

            <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition">Iniciar sesión</button>
        </form>
    );
}

export default LoginForm;