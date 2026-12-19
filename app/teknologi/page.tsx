import type { Metadata } from "next";
import { IconChip, IconShield, IconBook, IconBriefcase, IconChat, IconSearch } from "@/components/Icons";

export const metadata: Metadata = { title: "Ilmu Teknologi" };

const MODUL = [
  {
    icon: <IconChip />,
    tajuk: "Asas AI untuk kerja",
    teks: "Faham apa yang AI boleh dan tidak boleh lakukan, dan gunakannya dengan selamat.",
    isi: [
      "Tulis arahan yang jelas: tugas, konteks dan format jawapan",
      "Semak fakta dan angka sebelum digunakan",
      "Jangan masukkan data sulit syarikat atau pelanggan",
      "AI membantu kerja anda, bukan menggantikan pertimbangan anda",
    ],
    tahap: "Asas · 4 pelajaran",
  },
  {
    icon: <IconShield />,
    tajuk: "Keselamatan digital",
    teks: "Lindungi akaun, wang dan data anda daripada penipuan dalam talian.",
    isi: [
      "Kata laluan berbeza bagi setiap akaun, simpan dalam pengurus kata laluan",
      "Aktifkan pengesahan dua langkah (2FA)",
      "Kenali tanda pautan dan panggilan palsu sebelum bertindak",
      "Ditipu? Hubungi Pusat Respons Scam Kebangsaan (NSRC) di 997 dengan segera",
    ],
    tahap: "Asas · 4 pelajaran",
  },
  {
    icon: <IconBriefcase />,
    tajuk: "Excel & automasi kerja",
    teks: "Jimatkan masa pada tugasan berulang dengan hamparan yang tersusun.",
    isi: [
      "Susun data sebagai jadual (Format as Table)",
      "XLOOKUP, SUMIFS dan COUNTIFS untuk laporan harian",
      "PivotTable untuk ringkasan dalam beberapa klik",
      "Kenal pasti tugasan berulang yang boleh diautomasi",
    ],
    tahap: "Pertengahan · 5 pelajaran",
  },
  {
    icon: <IconSearch />,
    tajuk: "Menilai maklumat dalam talian",
    teks: "Bezakan sumber yang sahih daripada khabar angin, termasuk hal agama.",
    isi: [
      "Siapa yang menulis, dan adakah mereka berautoriti?",
      "Cari sumber asal, bukan tangkapan skrin",
      "Bagi hal agama, rujuk laman rasmi pihak berkuasa agama",
      "Tahan diri daripada berkongsi sebelum disemak",
    ],
    tahap: "Asas · 3 pelajaran",
  },
  {
    icon: <IconBook />,
    tajuk: "Belajar kemahiran baharu",
    teks: "Cara belajar yang sesuai untuk orang bekerja: sedikit, tetapi berterusan.",
    isi: [
      "15 hingga 20 minit sehari lebih berkesan daripada sekali-sekala",
      "Belajar melalui projek kecil yang berguna untuk kerja anda",
      "Catat apa yang dipelajari supaya mudah diulang kaji",
      "Kongsi dengan rakan sekerja: mengajar menguatkan ingatan",
    ],
    tahap: "Asas · 3 pelajaran",
  },
  {
    icon: <IconChat />,
    tajuk: "Komunikasi digital profesional",
    teks: "Emel, mesej dan mesyuarat dalam talian yang jelas dan beradab.",
    isi: [
      "Emel ringkas: tujuan di ayat pertama, tindakan di akhir",
      "Adab kumpulan WhatsApp dan Teams di tempat kerja",
      "Mesyuarat dalam talian yang bermula dan tamat tepat pada masanya",
      "Menulis laporan yang mudah dibaca oleh ketua",
    ],
    tahap: "Asas · 4 pelajaran",
  },
];

export default function Teknologi() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" />
        <div className="container">
          <span className="eyebrow">Ilmu Teknologi</span>
          <h1>Kekal relevan, satu kemahiran pada satu masa</h1>
          <p>
            Modul ringkas dan praktikal untuk warga kerja. Setiap pelajaran boleh dihabiskan dalam masa rehat
            tengah hari.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <div className="grid-3">
            {MODUL.map((m) => (
              <div key={m.tajuk} className="card module">
                <div className="icon-tile">{m.icon}</div>
                <h3>{m.tajuk}</h3>
                <p>{m.teks}</p>
                <ul>
                  {m.isi.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <div className="level">{m.tahap} · akan datang</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
