import { useState, type FormEvent } from "react";
import { supabase } from "../supabase-client";
import { useNavigate } from "react-router-dom";


const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const [isSignUp, setIsSignUp] = useState(false);

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isSignUp) {
            const { error } = await supabase.auth.signUp({ email, password })
            if (error) {
                alert(`Error al registrarse ${error.message}`)
                return;
            }
            setIsSignUp(false)
            alert("Usuario registrado correctamente")
            return;
        }

        else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                alert(`Error al iniciar sesión: ${error.message}`);
                return;
            }
        }

        setEmail("");
        setPassword("");

        navigate("/")
    };

    const handleSignUp = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsSignUp(!isSignUp)
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
            <div className="w-full max-w-md p-8 bg-gray-800 rounded-lg shadow-lg">
                <h2 className="mb-6 text-3xl font-bold text-center">{isSignUp ? "Sign Up" : "Login"}</h2>
                <form className="space-y-4" onSubmit={handleLogin}>
                    <div>
                        <label className="block mb-1 text-sm font-medium">Email</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium">Password</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 font-bold text-white bg-blue-600 rounded hover:bg-blue-700 transition duration-200"
                    >
                        Send
                    </button>

                    <button
                        onClick={handleSignUp}
                        className="w-full py-2 font-bold text-white border-blue-600 border-2 rounded hover:border-blue-200 transition duration-200"
                    >
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
