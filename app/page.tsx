"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = (e: React.FormEvent) => {
    e.preventDefault();

    
    try{
      if (email === "gabriel@perlaza.com" && password === "123456") {
      router.push("/dashboard");
    } else {
      setError("Correo o contraseña incorrectos");
    }
    }catch (error) {
      setError("Ocurrió un error al iniciar sesión")
      console.error("Error al iniciar sesión:", error);
    }
  };

  return (
    <div className="contenedor">
      <form className="card" onSubmit={iniciarSesion}>
        <h1>Iniciar Sesión</h1>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Ingresar
        </button>
      </form>
    </div>
  );
}
