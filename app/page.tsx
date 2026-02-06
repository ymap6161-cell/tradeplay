"use client";

import { useState } from "react";
import { supabase } from "../../src/lib/supabase";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signUp = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Регистрация успешна! Проверь email.");
    }
    setLoading(false);
  };

  const signIn = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Вход выполнен!");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 40, maxWidth: 400 }}>
      <h1>Регистрация / Вход</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 20 }}
      />

      <button onClick={signUp} disabled={loading} style={{ width: "100%", padding: 10 }}>
        Регистрация
      </button>

      <br /><br />

      <button onClick={signIn} disabled={loading} style={{ width: "100%", padding: 10 }}>
        Вход
      </button>
    </div>
  );
}
