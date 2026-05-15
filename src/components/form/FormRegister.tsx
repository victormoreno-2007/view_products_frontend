import { useState, type ComponentPropsWithoutRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../features/auth/service/authService";
import CustomInput from "../inputs/CustomInput";

type FormSubmitHandler = NonNullable<ComponentPropsWithoutRef<"form">["onSubmit"]>;

const FormRegister = () => {
    const [lastname, setLastName] = useState("");
    const [firstname, setFirstName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleSubmit: FormSubmitHandler = async (event) => {
        event.preventDefault();

        if (!lastname.trim() || !firstname.trim() || !email.trim() || !password.trim()) {
            setErrorMsg("Por favor, ingrese todos los valores");
            return;
        }

        try {
            setIsLoading(true);
            setErrorMsg(null);

            await register({
                firstname: firstname.trim(),
                lastName: lastname.trim(),
                email: email.trim(),
                password,
            });

            navigate("/login");
        } catch (error) {
            console.log("Error al registrar:", error);
            setErrorMsg("No se pudo crear la cuenta. Verifica tus datos o intenta más tarde");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="
                relative mx-auto flex w-full max-w-lg flex-col gap-5 overflow-hidden
                rounded-[2rem] border border-white/10 bg-[#07071A]/90 p-6
                shadow-[0_24px_90px_rgba(0,0,135,0.36)] backdrop-blur-xl
                sm:p-8
                [&_input]:w-full
                [&_input]:rounded-2xl
                [&_input]:border
                [&_input]:border-white/10
                [&_input]:bg-white/10
                [&_input]:px-5
                [&_input]:py-3.5
                [&_input]:text-sm
                [&_input]:font-medium
                [&_input]:text-white
                [&_input]:outline-none
                [&_input]:transition
                [&_input]:duration-300
                [&_input]:placeholder:text-[#A0AEC0]
                [&_input]:hover:border-[#2CAAFF]/50
                [&_input]:hover:bg-white/[0.13]
                [&_input]:focus:border-[#2CAAFF]
                [&_input]:focus:bg-white/15
                [&_input]:focus:shadow-[0_0_0_4px_rgba(44,170,255,0.12)]
            "
        >
            <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-[#2CAAFF]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-[#5E3AE2]/30 blur-3xl" />

            <div className="relative z-10 text-center">
                <span className="mb-3 inline-flex rounded-full border border-[#2CAAFF]/25 bg-[#2CAAFF]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#BFEAFF]">
                    Nueva cuenta
                </span>

                <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Crea tu vitrina
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#A0AEC0]">
                    Regístrate para publicar tus productos y compartir tu catálogo con tus clientes.
                </p>
            </div>

            {errorMsg && (
                <div className="relative z-10 flex items-start gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-100 shadow-[0_10px_26px_rgba(239,68,68,0.12)]">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-xs font-black">
                        !
                    </span>
                    <p className="leading-5">{errorMsg}</p>
                </div>
            )}

            <div className="relative z-10 flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <CustomInput
                        type="text"
                        placeholder="Nombre"
                        value={firstname}
                        onChange={(event) => setFirstName(event.target.value)}
                    />

                    <CustomInput
                        type="text"
                        placeholder="Apellido"
                        value={lastname}
                        onChange={(event) => setLastName(event.target.value)}
                    />
                </div>

                <CustomInput
                    type="email"
                    placeholder="Email comercial"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <CustomInput
                    type="password"
                    placeholder="Crea una contraseña"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="
                    relative z-10 mt-2 flex w-full items-center justify-center gap-2
                    rounded-2xl bg-gradient-to-r from-[#000087] via-[#5E3AE2] to-[#2CAAFF]
                    px-5 py-3.5 text-sm font-bold text-white
                    shadow-[0_16px_40px_rgba(44,170,255,0.28)]
                    transition duration-300
                    hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(44,170,255,0.42)]
                    focus:outline-none focus:ring-4 focus:ring-[#2CAAFF]/25
                    disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0
                "
            >
                {isLoading ? (
                    <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        <span>Creando cuenta...</span>
                    </>
                ) : (
                    "Crear cuenta"
                )}
            </button>

            <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-center">
                <p className="text-sm text-[#A0AEC0]">
                    ¿Ya tienes una cuenta?{" "}
                    <Link
                        to="/login"
                        className="font-bold text-[#2CAAFF] transition-colors hover:text-white"
                    >
                        Inicia sesión aquí
                    </Link>
                </p>
            </div>
        </form>
    );
};

export default FormRegister;