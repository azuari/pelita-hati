import type { Metadata } from "next";
import Link from "@/components/NavLink";
import { RUJUKAN } from "@/data/rujukan";
import { IconArrow, IconLink } from "@/components/Icons";

export const metadata: Metadata = { title: "Etika Kerja" };

const byId = (id: string) => RUJUKAN.find((r) => r.id === id)!;

const TEMA = [
  {
    tajuk: "Amanah masa dan integriti",
    teks: "Masa kerja ialah amanah yang dibayar dengan gaji. Rujukan ini membincangkan integriti, curi tulang dan tuntutan palsu.",
    ids: ["bayan-231", "tinta-76-2026"],
  },
  {
    tajuk: "Hak pekerja dan tanggungjawab majikan",
    teks: "Islam menetapkan hak di kedua-dua belah pihak: gaji yang adil, dibayar tepat pada masanya, dan kerja yang ditunaikan dengan baik.",
    ids: ["bayan-196", "tinta-12-2025", "irsyad-789", "irsyad-647"],
  },
  {
    tajuk: "Rezeki yang halal",
    teks: "Persoalan tentang status gaji daripada pekerjaan tertentu, dan cara seseorang memperoleh jawatannya.",
    ids: ["kafi-1548", "kafi-1874", "kafi-929"],
  },
  {
    tajuk: "Hadiah, rasuah dan wang pelincir",
    teks: "Garis antara hadiah dan suapan sering kabur di tempat kerja. Rujukan ini membantu memahami perbezaannya.",
    ids: ["kafi-1454", "kafi-1457", "kafi-711", "bayan-200"],
  },
];

const AMALAN = [
  { t: "Rekod masa dengan jujur", p: "Catat waktu masuk, keluar dan rehat sebagaimana sebenarnya." },
  { t: "Ikut polisi hadiah organisasi", p: "Isytihar hadiah yang diterima kerana jawatan, mengikut prosedur majikan." },
  { t: "Tuntutan yang tepat", p: "Semak resit dan butiran sebelum menghantar tuntutan elaun atau perjalanan." },
  { t: "Laporkan salah laku", p: "Rasuah boleh dilaporkan kepada SPRM melalui saluran rasminya." },
];

export default function EtikaKerja() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" />
        <div className="container">
          <span className="eyebrow">Etika &amp; Kerja sebagai Ibadah</span>
          <h1>Meja kerja juga tempat beramal</h1>
          <p>
            Bahagian ini menghimpunkan rujukan rasmi tentang amanah, hak pekerja, rezeki halal dan integriti,
            supaya kerja harian anda selari dengan nilai yang anda pegang.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container grid-2">
          {TEMA.map((t) => (
            <div key={t.tajuk} className="card">
              <h3 style={{ marginTop: 0 }}>{t.tajuk}</h3>
              <p>{t.teks}</p>
              <div className="bot-refs" style={{ marginTop: 18 }}>
                {t.ids.map((id) => {
                  const r = byId(id);
                  return (
                    <a key={id} className="bot-ref" href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)" }}>
                      <div className="t">{r.tajuk}</div>
                      <div className="s" style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <span>{r.siri}</span>
                        <span style={{ color: "var(--emerald)", fontWeight: 600, display: "inline-flex", gap: 6, alignItems: "center" }}>
                          Baca <IconLink size={13} />
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Amalan praktikal</span>
            <h2>Empat kebiasaan kecil yang menjaga integriti</h2>
          </div>
          <div className="steps">
            {AMALAN.map((a) => (
              <div key={a.t} className="step">
                <h4>{a.t}</h4>
                <p>{a.p}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <Link href="/rujukan/?k=etika" className="btn btn-ghost">
              Semua rujukan etika kerja <IconArrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
