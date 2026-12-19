import type { Metadata } from "next";
import ChatDemo from "@/components/ChatDemo";
import { IconInfo } from "@/components/Icons";

export const metadata: Metadata = { title: "Tanya Pelita" };

export default function Tanya() {
  return (
    <>
      <section className="page-hero tanya-hero">
        <div className="hero-bg" />
        <div className="container">
          <span className="eyebrow">Tanya Pelita · Demo</span>
          <h1>Tanya, dan dapatkan rujukan rasmi</h1>
          <p>
            Tanya Pelita mencari dalam Perpustakaan Rujukan dan memaparkan jawapan rasmi yang berkaitan. Ia tidak
            mengeluarkan hukum sendiri, dan berterus terang apabila tiada rujukan ditemui.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container chat-shell">
          <ChatDemo />
          <aside>
            <div className="side-card">
              <h3>Cara Tanya Pelita menjawab</h3>
              <ol>
                <li>Semak sama ada persoalan menyentuh kes peribadi atau akidah. Jika ya, terus rujuk pihak berautoriti.</li>
                <li>Cari dalam rujukan rasmi yang ada dalam koleksi.</li>
                <li>Jika rujukan cukup berkaitan, paparkan tajuk, persoalan dan pautan ke jawapan rasmi.</li>
                <li>Jika tiada, katakan dengan jujur. Tiada tekaan.</li>
              </ol>
            </div>
            <div className="side-card">
              <div className="notice" style={{ padding: 0, background: "none", border: 0 }}>
                <IconInfo />
                <div>
                  <b>Versi demo.</b> Carian kini dibantu AI untuk memadankan soalan bebas dengan koleksi rujukan
                  rasmi sedia ada sahaja - AI tidak mengeluarkan hukum sendiri, dan hanya memaparkan tajuk serta
                  pautan (fallback ke carian kata kunci jika AI tiada). Ringkasan dan petikan teks asal akan
                  ditambah selepas kebenaran bertulis daripada pihak berautoriti diterima.
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
