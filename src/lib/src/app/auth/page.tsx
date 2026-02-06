"use client";
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const signUp = async () => {
    setMsg("Signing up...");
    const { error } = await supabase.auth.signUp({ email, password });
    setMsg(error ? "❌ " + error.message : "✅ Registered! Check email if required.");
  };

  const signIn = async () => {
    setMsg("Signing in...");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMsg(error ? "❌ " + error.message : "✅ Logged in!");
  };

  return (
    <main className="min-h-screen grid place-items-center bg-gray-900 text-white p-6">
      <div className="w-full max-w-sm bg-gray-800 p-6 rounded-xl">
        <h1 className="text-2xl font-bold mb-4">Auth</h1>

        <input
          className="w-full mb-3 p-2 text-black rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-4 p-2 text-black rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex gap-2">
          <button onClick={signUp} className="flex-1 bg-green-500 py-2 rounded font-semibold">
            Register
          </button>
          <button onClick={signIn} className="flex-1 bg-white text-black py-2 rounded font-semibold">
            Login
          </button>
        </div>

        {msg && <p className="text-sm mt-4 text-yellow-300 whitespace-pre-wrap">{msg}</p>}
      </div>
    </main>
  );
}
