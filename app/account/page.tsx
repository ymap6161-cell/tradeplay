"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const e = data.user?.email;
      if (!e) router.push("/auth");
      else setEmail(e);
    });
  }, [router]);

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/auth");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Кабинет ✅</h1>
      <p>Ты вошёл как: <b>{email}</b></p>
      <button onClick={logout}>Выйти</button>
    </div>
  );
}
