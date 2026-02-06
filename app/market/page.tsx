"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";

type Offer = {
  id: string;
  game: string;
  title: string;
  price: number;
  description: string | null;
  created_at: string;
};

export default function MarketPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("offers")
      .select("id, game, title, price, description, created_at")
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    setOffers((data as Offer[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Маркет аккаунтов</h1>

      <div style={{ marginBottom: 14 }}>
        <Link href="/sell">➕ Добавить объявление</Link>
        {"  |  "}
        <Link href="/account">👤 Мои объявления</Link>
      </div>

      {loading && <p>Загрузка...</p>}

      {!loading && offers.length === 0 && <p>Пока объявлений нет.</p>}

      <div style={{ display: "grid", gap: 12, maxWidth: 900 }}>
        {offers.map((o) => (
          <Link
            key={o.id}
            href={`/offer/${o.id}`}
            style={{
              display: "block",
              border: "1px solid #ddd",
              padding: 14,
              borderRadius: 8,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ fontSize: 14, opacity: 0.8 }}>{o.game}</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>{o.title}</div>
            <div style={{ marginTop: 6, fontWeight: 700 }}>{o.price} €</div>
            {o.description ? (
              <div style={{ marginTop: 8, opacity: 0.9 }}>
                {o.description.length > 120 ? o.description.slice(0, 120) + "…" : o.description}
              </div>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  );
}
