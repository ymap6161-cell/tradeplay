"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signUp = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);

    if (error) return alert("Ошибка регистрации: " + error.message);
    alert("Ок! Проверь почту и подтверди email ✅");
  };

  const signIn = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error) return alert("Ошибка входа: " + error.message);
    router.push("/account"); // после входа
  };

  return (
    <div style={{ padding: 40, maxWidth: 420 }}>
      <h1 style={{ marginBottom: 12 }}>Регистрация / Вход</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        placeholder="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 14 }}
      />

      <button
        type="button"
        onClick={signUp}
        disabled={loading || !email || !password}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      >
        {loading ? "..." : "Регистрация"}
      </button>

      <button
        type="button"
        onClick={signIn}
        disabled={loading || !email || !password}
        style={{ width: "100%", padding: 10 }}
      >
        {loading ? "..." : "Вход"}
      </button>
    </div>
  );
}

