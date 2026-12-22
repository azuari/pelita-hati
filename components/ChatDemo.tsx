"use client";

import { useEffect, useRef, useState } from "react";
import { cari, type Hasil } from "@/lib/carian";
import { LAPORAN_AKTIF, pautanLaporan } from "@/lib/laporan";
import { IconLink, IconRefresh, IconSend, Logo } from "./Icons";

type Msg =
  | { id: number; dari: "user"; teks: string }
  | { id: number; dari: "bot"; hasil: Hasil | "mula" };

const CADANGAN = [
  "Boleh jamak solat semasa outstation balik hari?",
  "Adakah gaji saya wajib dizakatkan?",
  "Hukum guna kad kredit konvensional",
  "Kerja syif, boleh jamak solat?",
  "Majikan tak bayar gaji, boleh ambil sendiri?",
  "Macam mana solat dalam kapal terbang?",
  "Rakan sekerja berdengki dengan saya",
];

let seq = 0;

function Konsep({ k }: { k: string[] }) {
  if (!k.length) return null;
  return (
    <div className="konsep">
      Difahami sebagai:{" "}
      {k.map((c) => (
        <span key={c} className="tag">{c}</span>
      ))}
    </div>
  );
}

function JawapanBot({ hasil }: { hasil: Hasil | "mula" }) {
  if (hasil === "mula") {
    return (
      <>
        Assalamualaikum. Saya <b>Tanya Pelita</b>. Saya mencari jawapan dalam rujukan rasmi Pejabat Mufti
        Wilayah Persekutuan sahaja, dan tidak mengeluarkan hukum sendiri. Taip persoalan anda, atau pilih
        contoh di bawah.
      </>
    );
  }
  switch (hasil.jenis) {
    case "salam":
      return (
        <>
          Waalaikumussalam. Silakan kemukakan persoalan anda tentang solat, puasa, zakat, kewangan atau etika
          kerja. Saya akan carikan rujukan rasmi yang berkaitan.
        </>
      );
    case "krisis":
      return (
        <>
          Saya prihatin dengan apa yang anda lalui. Anda tidak perlu menghadapinya seorang diri. Sila hubungi{" "}
          <b>Befrienders KL di 03-7627 2929</b> (24 jam) atau <b>Talian Kasih 15999</b>, atau dapatkan
          bantuan kecemasan di <b>999</b> jika anda dalam bahaya. Berbual dengan seseorang yang anda percayai
          juga boleh membantu.
        </>
      );
    case "sensitif":
      return (
        <>
          <div className="bot-label">Perlu rujukan terus</div>
          Persoalan ini melibatkan hal peribadi atau akidah yang memerlukan penilaian pihak berautoriti
          berdasarkan keadaan anda sendiri. Saya tidak memberi ringkasan untuk topik ini. Sila hubungi
          pejabat mufti atau jabatan agama Islam negeri anda.
          <div className="bot-refs">
            <div className="bot-ref">
              <div className="t">Pejabat Mufti Wilayah Persekutuan</div>
              <div className="s">Untuk pertanyaan rasmi dan khidmat nasihat</div>
              <a href="https://www.muftiwp.gov.my" target="_blank" rel="noopener noreferrer">
                Ke laman rasmi <IconLink size={13} />
              </a>
            </div>
          </div>
        </>
      );
    case "tiada":
      return (
        <>
          <div className="bot-label">Tiada rujukan ditemui</div>
          <Konsep k={hasil.konsep} />
          Maaf, saya belum menemui rujukan rasmi yang cukup berkaitan dengan persoalan ini dalam koleksi
          Pelita Hati. Saya tidak akan meneka jawapannya. Anda boleh mencari di laman{" "}
          <a href="https://www.muftiwp.gov.my" target="_blank" rel="noopener noreferrer">
            Pejabat Mufti Wilayah Persekutuan
          </a>{" "}
          atau bertanya terus kepada jabatan agama negeri anda.
        </>
      );
    case "jawapan":
      return (
        <>
          <div className="bot-label">
            {hasil.rujukan.length} rujukan rasmi ditemui
          </div>
          <Konsep k={hasil.konsep} />
          Berikut rujukan rasmi yang membincangkan persoalan anda. Sila baca jawapan penuh di laman sumber:
          <div className="bot-refs">
            {hasil.rujukan.map((r) => (
              <div key={r.id} className="bot-ref">
                <div className="t">{r.tajuk}</div>
                <div className="s">
                  <b>Persoalan:</b> {r.soalan}
                </div>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  Baca jawapan rasmi <IconLink size={13} />
                </a>
              </div>
            ))}
          </div>
        </>
      );
  }
}

export default function ChatDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([{ id: seq++, dari: "bot", hasil: "mula" }]);
  const [teks, setTeks] = useState("");
  const [sibuk, setSibuk] = useState(false);
  const badan = useRef<HTMLDivElement>(null);

  useEffect(() => {
    badan.current?.scrollTo({ top: badan.current.scrollHeight, behavior: "smooth" });
  }, [msgs, sibuk]);

  const hantar = async (q: string) => {
    const soalan = q.trim();
    if (!soalan || sibuk) return;
    setMsgs((m) => [...m, { id: seq++, dari: "user", teks: soalan }]);
    setTeks("");
    setSibuk(true);

    let hasil: Hasil;
    try {
      const res = await fetch("/api/tanya/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ soalan }),
      });
      hasil = res.ok ? await res.json() : cari(soalan); // server gagal -> carian tempatan
    } catch {
      hasil = cari(soalan); // offline/rangkaian gagal -> carian tempatan
    }

    setMsgs((m) => [...m, { id: seq++, dari: "bot", hasil }]);
    setSibuk(false);
  };

  const semula = () => {
    setMsgs([{ id: seq++, dari: "bot", hasil: "mula" }]);
    setTeks("");
  };

  return (
    <div className="chat">
      <div className="chat-top">
        <div className="who">
          <div className="avatar"><Logo size={26} /></div>
          <div>
            <b>Tanya Pelita</b>
            <span>Demo · carian dibantu AI dalam rujukan rasmi</span>
          </div>
        </div>
        <button className="btn btn-ghost" style={{ padding: "8px 14px", fontSize: 13 }} onClick={semula}>
          <IconRefresh /> Mula semula
        </button>
      </div>

      <div className="chat-body" ref={badan} aria-live="polite">
        {msgs.map((m, i) =>
          m.dari === "user" ? (
            <div key={m.id} className="msg user">
              <div className="bubble">{m.teks}</div>
            </div>
          ) : (
            <div key={m.id} className="msg bot">
              <div className="avatar" style={{ width: 32, height: 32 }}><Logo size={22} /></div>
              <div className="bubble">
                <JawapanBot hasil={m.hasil} />
                {LAPORAN_AKTIF && m.hasil !== "mula" && (() => {
                  const sebelum = msgs[i - 1];
                  if (!sebelum || sebelum.dari !== "user") return null;
                  return (
                    <a
                      className="lapor"
                      style={{ display: "inline-block", marginTop: 10, fontSize: 12, opacity: 0.75 }}
                      href={pautanLaporan(sebelum.teks, m.hasil.rujukan.map((r) => r.tajuk))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Laporkan jawapan
                    </a>
                  );
                })()}
              </div>
            </div>
          )
        )}
        {sibuk && (
          <div className="msg bot">
            <div className="avatar" style={{ width: 32, height: 32 }}><Logo size={22} /></div>
            <div className="bubble" style={{ padding: 0 }}>
              <span className="typing"><i /><i /><i /></span>
            </div>
          </div>
        )}
      </div>

      {msgs.length <= 2 && (
        <div className="suggest">
          {CADANGAN.map((c) => (
            <button key={c} onClick={() => hantar(c)}>
              {c}
            </button>
          ))}
        </div>
      )}

      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          hantar(teks);
        }}
      >
        <input
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder="Taip persoalan anda…"
          aria-label="Persoalan anda"
          maxLength={300}
        />
        <button className="send" type="submit" disabled={!teks.trim() || sibuk} aria-label="Hantar">
          <IconSend />
        </button>
      </form>
    </div>
  );
}
