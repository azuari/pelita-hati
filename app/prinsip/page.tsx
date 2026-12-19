import type { Metadata } from "next";
import { IconInfo } from "@/components/Icons";

export const metadata: Metadata = { title: "Prinsip Kami" };

const PRINSIP = [
  {
    t: "Sumber rasmi sahaja",
    p: "Kandungan agama hanya diambil daripada pihak berautoriti yang diiktiraf, seperti Pejabat Mufti Wilayah Persekutuan, jabatan mufti negeri dan portal fatwa JAKIM.",
  },
  {
    t: "Setiap jawapan ada rujukan",
    p: "Setiap rujukan memaparkan badan yang mengeluarkannya, tajuk, siri dan pautan terus ke laman rasmi.",
  },
  {
    t: "Teks asal dipaparkan",
    p: "Selepas kebenaran diterima, setiap ringkasan akan disertakan petikan asal supaya pengguna boleh menyemaknya sendiri.",
  },
  {
    t: "Tiada rujukan, tiada jawapan",
    p: "Jika tiada sumber yang relevan, Tanya Pelita menyatakannya dengan jujur dan mengarahkan pengguna kepada pejabat agama.",
  },
  {
    t: "Tiada fatwa peribadi",
    p: "Bagi persoalan seperti talak, faraid atau muamalat khusus, pengguna diarahkan terus kepada pihak berautoriti.",
  },
  {
    t: "Konteks dinyatakan",
    p: "Fatwa negeri terpakai di negeri berkenaan. Mazhab Syafi'i dijadikan rujukan utama, selaras dengan amalan di Malaysia.",
  },
  {
    t: "Hormat hak cipta",
    p: "Kandungan hanya digunakan setelah mendapat kebenaran bertulis, atau dalam bentuk tajuk dan pautan ke laman asal.",
  },
];

export default function Prinsip() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" />
        <div className="container">
          <span className="eyebrow">Prinsip &amp; Penafian</span>
          <h1>Kurator, bukan pentafsir</h1>
          <p>
            Pelita Hati hanya mencari dan memaparkan jawapan yang telah dikeluarkan oleh pihak berautoriti agama.
            Kami tidak menghasilkan hukum sendiri.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container grid-2">
          {PRINSIP.map((p, i) => (
            <div key={p.t} className="card">
              <div className="principle-num">0{i + 1}</div>
              <h3 style={{ marginTop: 6 }}>{p.t}</h3>
              <p>{p.p}</p>
            </div>
          ))}
          <div className="card" style={{ background: "var(--mint)", borderColor: "var(--mint-2)" }}>
            <div className="principle-num">Status</div>
            <h3 style={{ marginTop: 6 }}>Kebenaran penggunaan kandungan</h3>
            <p>
              Permohonan kebenaran sedang dikemukakan kepada Pejabat Mufti Wilayah Persekutuan. Sehingga
              kebenaran diterima, Pelita Hati hanya memaparkan tajuk rasmi, persoalan yang dibincangkan dan
              pautan ke laman sumber.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="notice">
            <IconInfo />
            <div>
              <b>Penafian.</b> Pelita Hati ialah platform dakwah bukan komersial dan tidak mewakili mana-mana
              pihak berkuasa agama. Maklumat di laman ini adalah untuk rujukan am. Bagi keputusan yang
              melibatkan keadaan peribadi anda, sila dapatkan nasihat daripada pejabat mufti atau jabatan agama
              Islam negeri anda.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
