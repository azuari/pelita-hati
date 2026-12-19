// Enjin carian demo untuk "Tanya Pelita".
//
// Versi ini TIDAK menggunakan AI. Ia memahami soalan bebas melalui tiga cara:
//  1. Imbuhan Bahasa Melayu dibuang (berdengki, kedengkian -> dengki).
//  2. Kumpulan konsep: perkataan seerti dipetakan kepada satu konsep
//     (iri hati, cemburu -> hasad; outstation, kursus luar -> musafir).
//  3. Skor padanan dengan tajuk, persoalan dan kata kunci setiap rujukan.
// Selepas kebenaran diterima, fungsi `cari()` boleh digantikan dengan carian
// RAG (embedding + re-ranking) tanpa mengubah antara muka chatbot.

import { RUJUKAN, type Rujukan } from "@/data/rujukan";

export type Jenis = "jawapan" | "tiada" | "sensitif" | "krisis" | "salam";

export interface Hasil {
  jenis: Jenis;
  rujukan: Rujukan[];
  konsep: string[]; // konsep yang dikenal pasti daripada soalan
}

const HENTI = new Set(
  `apa apakah adakah boleh bolehkah saya kami kita aku awak anda yang dan atau di ke dari daripada untuk dengan
  ini itu tu ni hukum macam mana bagaimana bila bilakah kenapa mengapa sah tak tidak ada ialah adalah jika kalau
  sekiranya pada dalam oleh tentang perlu nak hendak mahu ustaz tolong sila terima kasih hari berapa harga sekarang
  betul ke seseorang orang demi bagi sesama lain lagi juga pun sahaja saja sangat lebih kurang seperti iaitu kerana
  sebab supaya agar ia dia mereka kepada akan sudah telah masih mesti patut wajibkah harus haruskah`.split(/\s+/)
);

// Konsep: kata dasar -> label konsep. Kata dasar ditulis tanpa imbuhan.
const KONSEP: Record<string, string> = {
  hasad: "hasad", dengki: "hasad", iri: "hasad", cemburu: "hasad", busuk: "hasad",
  umpat: "umpat", ghibah: "umpat", gosip: "umpat", gossip: "umpat", kutuk: "umpat",
  fitnah: "fitnah", tabayyun: "fitnah", viral: "fitnah", tular: "fitnah", sangka: "fitnah",
  jamak: "jamak", jama: "jamak", jamaq: "jamak", qasar: "qasar", qashar: "qasar",
  outstation: "musafir", oustation: "musafir", musafir: "musafir", travel: "musafir", kursus: "musafir",
  syif: "syif", shift: "syif",
  zakat: "zakat", gaji: "gaji", upah: "gaji", elaun: "gaji", bonus: "gaji",
  kwsp: "kwsp", epf: "kwsp",
  kredit: "kad kredit", riba: "riba", faedah: "riba", interest: "riba",
  hutang: "hutang", pinjam: "hutang", loan: "hutang",
  rasuah: "rasuah", suap: "rasuah", pelincir: "rasuah", kopi: "rasuah",
  hadiah: "hadiah", tip: "hadiah",
  puasa: "puasa", ramadan: "puasa", ramadhan: "puasa", buka: "puasa",
  jumaat: "jumaat",
  integriti: "integriti", ponteng: "integriti", tulang: "integriti", tuntut: "integriti", claim: "integriti",
  majikan: "majikan", bos: "majikan", syarikat: "majikan",
  kereta: "kenderaan", keretapi: "kenderaan", tren: "kenderaan", ets: "kenderaan",
  terbang: "kenderaan", pesawat: "kenderaan", flight: "kenderaan", kapal: "kenderaan",
};

const SENSITIF = [
  "talak", "cerai", "lafaz", "nikah", "kahwin", "poligami", "fasakh", "khuluk", "rujuk isteri",
  "nafkah", "hadanah", "faraid", "pusaka", "wasiat", "hibah", "murtad", "sesat", "akidah",
  "ajaran", "syirik", "sihir", "kafir", "bomoh", "khurafat",
];
const KRISIS = ["bunuh diri", "nak mati", "mahu mati", "tak nak hidup", "akhiri hidup", "cederakan diri"];
const SALAM = ["assalamualaikum", "salam", "hai", "helo", "hello", "selamat pagi", "selamat petang", "selamat malam"];

export function normal(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9\s#-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Buang imbuhan Bahasa Melayu yang lazim. Ringkas, tetapi memadai untuk demo.
export function dasar(w: string): string {
  if (w.length <= 4 || KONSEP[w]) return w;
  let s = w;
  for (const a of ["nya", "kan", "lah", "kah", "an", "i"]) {
    if (s.endsWith(a) && s.length - a.length >= 4) { s = s.slice(0, -a.length); break; }
  }
  for (const a of ["memper", "berke", "keber", "meng", "peng", "meny", "peny", "mem", "pem", "men", "pen", "ber", "ter", "per", "me", "pe", "di", "ke", "se"]) {
    if (s.startsWith(a) && s.length - a.length >= 3) {
      let r = s.slice(a.length);
      if ((a === "meny" || a === "peny") && r) r = "s" + r; // menyebar -> sebar
      s = r;
      break;
    }
  }
  return s;
}

const kata = (s: string) => normal(s).split(" ").filter(Boolean);
const ada = (teks: string, senarai: string[]) => senarai.some((k) => teks.includes(k));

// Indeks setiap rujukan: kata dasar dan konsep
const INDEKS = RUJUKAN.map((r) => {
  const kunci = new Set<string>();
  const konsep = new Set<string>();
  for (const k of r.kataKunci) for (const w of kata(k)) {
    const d = dasar(w);
    kunci.add(d);
    if (KONSEP[d]) konsep.add(KONSEP[d]);
  }
  const badan = new Set(kata(r.tajuk + " " + r.soalan).map(dasar));
  for (const d of badan) if (KONSEP[d]) konsep.add(KONSEP[d]);
  return { r, kunci, konsep, badan };
});

export function cari(soalan: string): Hasil {
  const n = normal(soalan);
  const kosong = (jenis: Jenis): Hasil => ({ jenis, rujukan: [], konsep: [] });
  if (!n) return kosong("tiada");
  if (ada(n, KRISIS)) return kosong("krisis");

  const token = kata(soalan).filter((w) => w.length > 1 && !HENTI.has(w)).map(dasar);
  if (token.length === 0 || (ada(n, SALAM) && token.length <= 2)) return kosong("salam");
  if (ada(n, SENSITIF)) return kosong("sensitif");

  const konsepSoalan = [...new Set(token.map((t) => KONSEP[t]).filter(Boolean))];

  const skor = INDEKS.map(({ r, kunci, konsep, badan }) => {
    let s = 0;
    let kena = false;
    for (const c of konsepSoalan) if (konsep.has(c)) { s += 4; kena = true; }
    for (const t of token) {
      if (kunci.has(t)) { s += 2; kena = true; }
      else if (t.length >= 4 && badan.has(t)) s += 1;
    }
    return { r, s: kena ? s : 0 };
  })
    .filter((x) => x.s >= 4)
    .sort((a, b) => b.s - a.s);

  if (skor.length === 0) return { jenis: "tiada", rujukan: [], konsep: konsepSoalan };
  const atas = skor[0].s;
  const pilih = skor.filter((x) => x.s >= atas * 0.6).slice(0, 3).map((x) => x.r);
  return { jenis: "jawapan", rujukan: pilih, konsep: konsepSoalan };
}
