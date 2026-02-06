"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

export default function SellPage() {
  const router = useRouter();

  const [game, setGame] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);

  // если не залогинен — кидаем на /auth
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) router.push("/auth");
    })();
  }, [router]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        alert("Сначала войди в аккаунт");
        router.push("/auth");
        return;
      }

      const g = game.trim();
      const t = title.trim();
      const p = price.trim();

      if (!g || !t || !p) {
        alert("Заполни обязательные поля: Игра, Заголовок, Цена");
        return;
      }

      const priceNumber = Number(p.replace(",", "."));
      if (Number.isNaN(priceNumber) || priceNumber <= 0) {
        alert("Цена должна быть числом больше 0");
        return;
      }

      const { error } = await supabase.from("offers").insert([
        {
          user_id: user.id,
          game: g,
          title: t,
          price: priceNumber,
          description: description.trim(),
        },
      ]);

      if (error) {
        console.error(error);
        alert("Ошибка сохранения: " + error.message);
        return;
      }

      alert("✅ Объявление опубликовано!");
      setGame("");
      setTitle("");
      setPrice("");
      setDescription("");

      router.push("/market");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Продать аккаунт</h1>
      <p>Заполни форму и нажми “Опубликовать”.</p>

      <input
        placeholder="Игра *"
        value={game}
        onChange={(e) => setGame(e.target.value)}
        style={{ display: "block", width: 360, marginBottom: 10, padding: 8 }}
      />

      <input
        placeholder="Заголовок *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ display: "block", width: 360, marginBottom: 10, padding: 8 }}
      />

      <input
        placeholder="Цена € *"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ display: "block", width: 360, marginBottom: 10, padding: 8 }}
      />

      <textarea
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ display: "block", width: 360, height: 120, marginBottom: 10, padding: 8 }}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Отправка..." : "Опубликовать"}
      </button>
    </div>
  );
}
