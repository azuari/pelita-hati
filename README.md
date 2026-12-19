# Pelita Hati

Prototaip laman web rujukan agama bersumber dan chatbot untuk warga kerja.
Dibina dengan **Next.js 16 + React 19 + TypeScript**, dieksport sebagai laman statik.

## Menjalankan di komputer anda

Perlu Node.js 20 atau lebih baharu.

```bash
npm install
npm run dev        # buka http://localhost:3000
```

## Membina untuk dihoskan

```bash
npm run build      # hasil di folder out/
```

### GitHub Pages
1. Cipta repo, contohnya `pelita-hati`, dan push kod ini.
2. Bina dengan laluan repo:
   ```bash
   NEXT_PUBLIC_BASE_PATH=/pelita-hati npm run build
   ```
   (Windows PowerShell: `$env:NEXT_PUBLIC_BASE_PATH="/pelita-hati"; npm run build`)
3. Muat naik isi `out/` ke cawangan `gh-pages`, dan tambah fail kosong `.nojekyll`
   (supaya folder `_next` tidak diabaikan).

### Vercel / Netlify
Sambungkan repo. Arahan build: `npm run build`, folder output: `out`.

## Struktur

| Fail / folder | Isi |
|---|---|
| `data/rujukan.ts` | Perpustakaan Rujukan: tajuk rasmi, persoalan, kata kunci, pautan |
| `lib/carian.ts` | Enjin carian chatbot (versi demo, kata kunci) |
| `components/ChatDemo.tsx` | Antara muka Tanya Pelita |
| `app/` | Halaman: Utama, Rujukan, Tanya, Etika Kerja, Teknologi, Prinsip |
| `app/globals.css` | Reka bentuk (warna, tipografi, susun atur) |

## Menambah rujukan

Tambah satu objek dalam `data/rujukan.ts`. Salin **tajuk dan pautan tepat** dari
laman rasmi. Medan `soalan` hanya menerangkan persoalan, **bukan jawapan**.
Medan `petikan` diisi hanya selepas kebenaran bertulis diterima.

## Langkah seterusnya (selepas kebenaran)

1. Isi `petikan` dengan teks asal yang dibenarkan.
2. Gantikan fungsi `cari()` dalam `lib/carian.ts` dengan carian RAG
   (embedding + re-ranking) di pelayan; antara muka chatbot tidak perlu diubah.
3. Kekalkan semakan topik sensitif dan jawapan "tiada rujukan".
