"use client";

import { useState } from "react";

export default function SellPage() {
  const [game, setGame] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    alert("Объявление отправлено");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Продать аккаунт</h1>

      <input
        placeholder="Название игры"
        value={game}
        onChange={(e) => setGame(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <input
        placeholder="Цена €"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <textarea
        placeholder="Описание аккаунта"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <button onClick={handleSubmit}>Опубликовать</button>
    </div>
  );
}