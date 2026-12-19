import Link from "@/components/NavLink";
import { Logo } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ color: "var(--ink)" }}>
              <Logo size={34} />
              <span className="brand-name">Pelita Hati</span>
            </div>
            <p className="disclaimer">
              Platform dakwah bukan komersial. Pelita Hati tidak mengeluarkan fatwa atau pandangan hukum
              sendiri. Semua jawapan agama dirujuk terus kepada sumber rasmi pihak berautoriti. Bagi
              persoalan peribadi, sila hubungi pejabat mufti atau jabatan agama negeri anda.
            </p>
          </div>
          <div>
            <h5>Jelajah</h5>
            <ul>
              <li><Link href="/rujukan/">Perpustakaan Rujukan</Link></li>
              <li><Link href="/tanya/">Tanya Pelita</Link></li>
              <li><Link href="/etika-kerja/">Etika Kerja</Link></li>
              <li><Link href="/teknologi/">Ilmu Teknologi</Link></li>
            </ul>
          </div>
          <div>
            <h5>Sumber rasmi</h5>
            <ul>
              <li><a href="https://www.muftiwp.gov.my" target="_blank" rel="noopener noreferrer">Pejabat Mufti Wilayah Persekutuan</a></li>
              <li><a href="https://efatwa.muftiwp.gov.my" target="_blank" rel="noopener noreferrer">e-Fatwa Wilayah Persekutuan</a></li>
              <li><Link href="/prinsip/">Prinsip &amp; penafian</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Pelita Hati · Prototaip untuk semakan</span>
          <span>Tajuk dan pautan rujukan milik Pejabat Mufti Wilayah Persekutuan</span>
          <span style={{ display: "inline-flex", alignItems: "center" }}>
            {/* Khidmat luar percuma (visitor-badge.laobi.icu) - zero-setup, jalan di mana-mana
                host (static/serverless). Angka disimpan di server pihak ketiga, bukan kita. */}
            <img
              src="https://visitor-badge.laobi.icu/badge?page_id=pelitahati-tanya-pelita"
              alt="Jumlah pelawat laman"
              style={{ height: 20, verticalAlign: "middle" }}
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
