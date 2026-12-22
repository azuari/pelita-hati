// Konfigurasi butang "Laporkan jawapan" (Google Form).
//
// Isi tiga nilai di bawah daripada pautan "Get pre-filled link" (isi TEST dalam dua soalan pertama):
//   https://docs.google.com/forms/d/e/<FORM_ID>/viewform?usp=pp_url&entry.111=TEST&entry.222=TEST
// -> FORM_URL   = bahagian sebelum "?"
// -> ENTRY_SOALAN  = nama parameter yang bernilai TEST pertama (contoh "entry.111")
// -> ENTRY_RUJUKAN = nama parameter yang bernilai TEST kedua   (contoh "entry.222")
// Selagi FORM_URL kosong, butang tidak dipaparkan.

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfG6fSkUHfpbJaWrijNNsR5GDwyeVIrITAp8y6iWvUUP6wwAA/viewform";
const ENTRY_SOALAN = "entry.1333538686";
const ENTRY_RUJUKAN = "entry.681740459";

export const LAPORAN_AKTIF = Boolean(FORM_URL && ENTRY_SOALAN && ENTRY_RUJUKAN);

export function pautanLaporan(soalan: string, rujukan: string[]): string {
  const p = new URLSearchParams({ usp: "pp_url" });
  p.set(ENTRY_SOALAN, soalan);
  p.set(ENTRY_RUJUKAN, rujukan.length ? rujukan.join(" | ") : "(tiada rujukan dipaparkan)");
  return `${FORM_URL}?${p.toString()}`;
}
