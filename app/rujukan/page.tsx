import type { Metadata } from "next";
import ReferenceBrowser from "@/components/ReferenceBrowser";
import { IconInfo } from "@/components/Icons";

export const metadata: Metadata = { title: "Perpustakaan Rujukan" };

export default function Rujukan() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" />
        <div className="container">
          <span className="eyebrow">Perpustakaan Rujukan</span>
          <h1>Persoalan pekerja, jawapan daripada sumber rasmi</h1>
          <p>
            Setiap rujukan memaparkan tajuk rasmi dan persoalan yang dibincangkan. Klik “Baca jawapan rasmi” untuk
            membaca jawapan penuh di laman pihak berautoriti.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <div className="notice notice-mint" style={{ marginBottom: 28 }}>
            <IconInfo />
            <div>
              Semua rujukan di sini diterbitkan oleh <b>Pejabat Mufti Wilayah Persekutuan</b>. Pelita Hati tidak
              menyalin atau meringkaskan jawapannya. Fatwa negeri terpakai di negeri masing-masing; bagi
              keadaan peribadi, sila rujuk jabatan agama negeri anda.
            </div>
          </div>
          <ReferenceBrowser />
        </div>
      </section>
    </>
  );
}
