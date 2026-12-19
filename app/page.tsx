import Link from "@/components/NavLink";
import { KATEGORI, RUJUKAN } from "@/data/rujukan";
import {
  IconArrow,
  IconBook,
  IconBriefcase,
  IconChat,
  IconChip,
  IconShield,
  Logo,
} from "@/components/Icons";

const KOMPONEN = [
  {
    href: "/rujukan/",
    icon: <IconBook />,
    tajuk: "Perpustakaan Rujukan",
    teks: "Persoalan harian pekerja disusun mengikut topik, setiap satu dipautkan terus ke jawapan rasmi pihak berautoriti.",
    pautan: "Jelajah rujukan",
  },
  {
    href: "/tanya/",
    icon: <IconChat />,
    tajuk: "Tanya Pelita",
    teks: "Chatbot yang mencari dalam sumber rasmi sahaja. Jika tiada rujukan, ia berterus terang dan mengarahkan anda kepada pihak yang betul.",
    pautan: "Cuba demo",
  },
  {
    href: "/etika-kerja/",
    icon: <IconBriefcase />,
    tajuk: "Etika Kerja",
    teks: "Amanah masa, integriti, hak pekerja dan rezeki halal: menghubungkan ibadah dengan meja kerja anda.",
    pautan: "Baca lanjut",
  },
  {
    href: "/teknologi/",
    icon: <IconChip />,
    tajuk: "Ilmu Teknologi",
    teks: "Modul ringkas tentang AI, keselamatan digital dan automasi kerja, supaya anda kekal relevan dalam kerjaya.",
    pautan: "Lihat modul",
  },
];

const PRINSIP = [
  { t: "Sumber rasmi sahaja", p: "Rujukan diambil daripada pihak berautoriti agama yang diiktiraf." },
  { t: "Setiap jawapan bersumber", p: "Tajuk, siri dan pautan rasmi dipaparkan pada setiap rujukan." },
  { t: "Tiada fatwa sendiri", p: "Pelita Hati mengumpul dan memaparkan, bukan mentafsir hukum." },
  { t: "Jujur bila tiada jawapan", p: "Tiada rujukan ditemui? Kami katakan begitu dan tunjukkan pihak yang wajar dirujuk." },
  { t: "Kes peribadi dirujuk", p: "Talak, faraid dan kes khusus diarahkan terus kepada pejabat agama." },
  { t: "Bukan komersial", p: "Platform dakwah untuk manfaat warga kerja, tanpa iklan dan tanpa bayaran." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div>
            <span className="pill">
              <span className="dot" /> Prototaip awal · untuk semakan
            </span>
            <h1>
              Ilmu yang <em>bersumber</em>,{" "}<br />
              untuk hati yang bekerja.
            </h1>
            <p className="hero-lead">
              Pelita Hati membantu warga kerja mencari jawapan agama daripada sumber rasmi dengan cepat,
              memahami agama melalui pemikiran yang benar, dan terus belajar ilmu teknologi untuk bekerja
              dengan lebih baik.
            </p>
            <div className="hero-actions">
              <Link href="/tanya/" className="btn btn-primary">
                Tanya Pelita <IconArrow />
              </Link>
              <Link href="/rujukan/" className="btn btn-ghost">
                Jelajah rujukan
              </Link>
            </div>
            <div className="hero-note">
              <IconShield size={18} /> {RUJUKAN.length} rujukan rasmi daripada Pejabat Mufti Wilayah Persekutuan
            </div>
          </div>

          <div className="hero-card" aria-label="Contoh perbualan dengan Tanya Pelita">
            <div className="mini-chat-head">
              <div className="avatar"><Logo size={26} /></div>
              <div>
                <b style={{ fontSize: 15 }}>Tanya Pelita</b>
                <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>Menjawab dari sumber rasmi sahaja</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 16 }}>
              <div className="bubble bubble-user">Bolehkah saya jamak solat semasa outstation balik hari?</div>
              <div className="bubble bubble-bot">
                Saya tidak mengeluarkan hukum sendiri. Ini rujukan rasmi yang membincangkan persoalan anda:
                <div className="bot-refs">
                  <div className="bot-ref">
                    <div className="t">AL-KAFI #1177: Hukum Solat Jamak Qasar Semasa Musafir Tanpa Bermalam</div>
                    <div className="s">Pejabat Mufti Wilayah Persekutuan</div>
                  </div>
                  <div className="bot-ref">
                    <div className="t">AL-KAFI #927: Solat Jamak dan Qasar di Tempat Kerja</div>
                    <div className="s">Pejabat Mufti Wilayah Persekutuan</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Apa yang ada di sini</span>
            <h2>Empat ruang, satu tujuan: bekerja sebagai ibadah</h2>
            <p>
              Direka untuk pekerja yang sibuk. Setiap bahagian boleh dibaca dalam beberapa minit, di pejabat,
              dalam perjalanan atau ketika rehat.
            </p>
          </div>
          <div className="grid-4">
            {KOMPONEN.map((k) => (
              <Link key={k.href} href={k.href} className="card">
                <div className="icon-tile">{k.icon}</div>
                <h3>{k.tajuk}</h3>
                <p>{k.teks}</p>
                <span className="card-link">
                  {k.pautan} <IconArrow size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container verse">
          <p className="arabic">إِنَّ اللَّهَ عَزَّ وَجَلَّ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ</p>
          <p className="meaning">
            “Sesungguhnya Allah Azza wa Jalla mencintai seseorang yang apabila dia mengerjakan sesuatu kerja,
            dia laksanakan dengan cemerlang.”
          </p>
          <p className="cite">
            Dipetik daripada{" "}
            <a
              href="https://www.muftiwp.gov.my/ms/artikel/bayan-linnas/3562-bayan-linnas-siri-ke-196-hak-pekerja-dalam-islam"
              target="_blank"
              rel="noopener noreferrer"
            >
              Bayan Linnas Siri ke-196: Hak Pekerja dalam Islam
            </a>
            , Pejabat Mufti Wilayah Persekutuan
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band">
            <span className="eyebrow">Prinsip kami</span>
            <h2>Kami mengumpul dan memaparkan. Kami tidak berfatwa.</h2>
            <div className="principles">
              {PRINSIP.map((p, i) => (
                <div key={p.t} className="principle">
                  <div className="principle-num">0{i + 1}</div>
                  <h4>{p.t}</h4>
                  <p>{p.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Topik untuk pekerja</span>
            <h2>Mulakan dengan persoalan yang paling kerap</h2>
          </div>
          <div className="grid-3">
            {KATEGORI.map((k) => {
              const n = RUJUKAN.filter((r) => r.kategori === k.id).length;
              return (
                <Link key={k.id} href={`/rujukan/?k=${k.id}`} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="tag">{n} rujukan</span>
                    <IconArrow />
                  </div>
                  <h3>{k.nama}</h3>
                  <p>{k.ringkas}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="cta">
            <h2>Ada persoalan semasa bekerja?</h2>
            <p>
              Tanya Pelita akan mencari rujukan rasmi yang berkaitan. Jika tiada, ia akan memberitahu anda
              dengan jujur dan menunjukkan pihak yang wajar dirujuk.
            </p>
            <Link href="/tanya/" className="btn btn-light">
              Cuba Tanya Pelita <IconArrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
