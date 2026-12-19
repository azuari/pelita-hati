// Route Handler "Tanya Pelita" - padankan soalan bebas pengguna dgn
// Perpustakaan Rujukan guna Gemini API, TANPA sekali-kali membenarkan AI
// mengeluarkan hukum/jawapan sendiri.
//
// PERATURAN KESELAMATAN (jangan ubah tanpa fikir semula):
// 1. Laluan krisis/sensitif/salam/tiada-token dikesan oleh cari() tempatan
//    SAHAJA - keputusan ni tidak pernah diserahkan kepada AI.
// 2. AI cuma boleh PILIH id drpd senarai RUJUKAN sedia ada (RAG) - tidak
//    boleh cipta id, url, atau teks jawapan/hukum baru.
// 3. Tiada GEMINI_API_KEY / API gagal -> fallback terus ke carian kata kunci
//    tempatan (cari()) - app kekal berfungsi macam versi demo asal.

import { NextResponse } from "next/server";
import { cari, type Hasil } from "@/lib/carian";
import { RUJUKAN, type Rujukan } from "@/data/rujukan";

// NOTA: guna alias "-latest" (bukan versi terkunci spt "gemini-2.0-flash")
// - versi terkunci boleh DEPRECATED oleh Google (dah berlaku sekali, lihat
// git history). Alias ni auto-update ke model flash-lite terkini di pihak
// Google, elak isu sama berulang.
const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent";

const SYSTEM_INSTRUCTION =
  "Anda membantu memadankan soalan pengguna dengan senarai rujukan fatwa rasmi yang diberi sahaja. " +
  "PERATURAN KETAT: " +
  "(1) JANGAN sekali-kali mengeluarkan hukum, fatwa atau jawapan fiqh sendiri - tugas anda HANYA memilih rujukan. " +
  "(2) HANYA pulangkan id yang wujud dalam senarai yang diberi - jangan cipta id baru. " +
  "(3) Jika tiada satu pun rujukan dalam senarai benar-benar berkaitan dengan soalan, pulangkan senarai \"ids\" kosong. " +
  "(4) Jangan pilih rujukan yang tidak berkaitan hanya untuk mengisi keputusan.";

async function carianAI(soalan: string, apiKey: string): Promise<Rujukan[]> {
  const senarai = RUJUKAN.map((r) => ({ id: r.id, tajuk: r.tajuk, soalan: r.soalan }));
  const prompt =
    `Soalan pengguna: ${JSON.stringify(soalan)}\n\n` +
    `Senarai rujukan rasmi (id, tajuk, soalan yang dibincangkan):\n${JSON.stringify(senarai)}`;

  const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            ids: { type: "array", items: { type: "string" }, maxItems: 3 },
          },
          required: ["ids"],
        },
        maxOutputTokens: 200,
      },
    }),
  });

  if (!res.ok) throw new Error(`Gemini API HTTP ${res.status}`);

  const data = await res.json();
  const teks: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!teks) return [];

  const parsed = JSON.parse(teks) as { ids?: string[] };
  const ids = Array.isArray(parsed.ids) ? parsed.ids : [];
  const peta = new Map(RUJUKAN.map((r) => [r.id, r]));
  return ids
    .map((id) => peta.get(id))
    .filter((r): r is Rujukan => Boolean(r))
    .slice(0, 3);
}

export async function POST(req: Request) {
  let soalan = "";
  try {
    const body = await req.json();
    soalan = typeof body?.soalan === "string" ? body.soalan : "";
  } catch {
    return NextResponse.json({ error: "Body tidak sah" }, { status: 400 });
  }

  // Carian tempatan dulu - ini jugalah gating keselamatan utk
  // krisis/sensitif/salam/token kosong (lihat lib/carian.ts).
  const asas = cari(soalan);

  if (asas.jenis === "krisis" || asas.jenis === "sensitif" || asas.jenis === "salam") {
    return NextResponse.json(asas);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(asas); // tiada key -> carian kata kunci tempatan sahaja
  }

  try {
    const dipilih = await carianAI(soalan, apiKey);
    if (dipilih.length > 0) {
      const hasil: Hasil = { jenis: "jawapan", rujukan: dipilih, konsep: asas.konsep };
      return NextResponse.json(hasil);
    }
    return NextResponse.json(asas); // AI tiada match -> kekalkan keputusan tempatan (mungkin "tiada"/"jawapan")
  } catch (err) {
    console.error("Carian AI gagal, fallback ke carian kata kunci:", err);
    return NextResponse.json(asas); // fallback selamat - app kekal berfungsi
  }
}
