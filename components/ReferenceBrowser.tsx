"use client";

import { useEffect, useMemo, useState } from "react";
import { KATEGORI, RUJUKAN, type Kategori } from "@/data/rujukan";
import { normal } from "@/lib/carian";
import RefCard from "./RefCard";
import { IconSearch } from "./Icons";

export default function ReferenceBrowser() {
  const [q, setQ] = useState("");
  const [kat, setKat] = useState<Kategori | "semua">("semua");

  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("k");
    if (k && KATEGORI.some((c) => c.id === k)) setKat(k as Kategori);
  }, []);

  const pilih = (k: Kategori | "semua") => {
    setKat(k);
    const url = new URL(window.location.href);
    if (k === "semua") url.searchParams.delete("k");
    else url.searchParams.set("k", k);
    window.history.replaceState(null, "", url);
  };

  const hasil = useMemo(() => {
    const n = normal(q);
    return RUJUKAN.filter((r) => {
      if (kat !== "semua" && r.kategori !== kat) return false;
      if (!n) return true;
      const badan = normal([r.tajuk, r.soalan, r.siri, ...r.kataKunci].join(" "));
      return n.split(" ").every((t) => badan.includes(t));
    });
  }, [q, kat]);

  const tunjukKumpulan = kat === "semua" && !q.trim();

  return (
    <>
      <div className="toolbar">
        <label className="search">
          <IconSearch />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari: jamak, zakat, kad kredit, syif…"
            aria-label="Cari rujukan"
          />
        </label>
      </div>
      <div className="chips" style={{ marginBottom: 32 }} role="tablist" aria-label="Kategori">
        <button className={`chip${kat === "semua" ? " on" : ""}`} onClick={() => pilih("semua")}>
          Semua ({RUJUKAN.length})
        </button>
        {KATEGORI.map((k) => (
          <button key={k.id} className={`chip${kat === k.id ? " on" : ""}`} onClick={() => pilih(k.id)}>
            {k.nama}
          </button>
        ))}
      </div>

      {hasil.length === 0 ? (
        <div className="empty">
          Tiada rujukan ditemui untuk carian ini. Cuba perkataan lain, atau{" "}
          <a href="https://www.muftiwp.gov.my" target="_blank" rel="noopener noreferrer">
            cari di laman Pejabat Mufti Wilayah Persekutuan
          </a>
          .
        </div>
      ) : tunjukKumpulan ? (
        KATEGORI.map((k) => (
          <div key={k.id} className="cat-block">
            <h2>{k.nama}</h2>
            <p className="sub">{k.ringkas}</p>
            <div className="ref-list">
              {RUJUKAN.filter((r) => r.kategori === k.id).map((r) => (
                <RefCard key={r.id} r={r} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <>
          <p style={{ color: "var(--ink-3)", marginBottom: 16, fontSize: 14 }}>{hasil.length} rujukan</p>
          <div className="ref-list">
            {hasil.map((r) => (
              <RefCard key={r.id} r={r} showCat />
            ))}
          </div>
        </>
      )}
    </>
  );
}
