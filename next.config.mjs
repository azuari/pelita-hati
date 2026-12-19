/** @type {import('next').NextConfig} */
// NOTA: output:"export" (static, utk GitHub Pages) DIBUANG - app ni sekarang
// perlukan server (Route Handler /api/tanya utk panggil Gemini API dgn
// GEMINI_API_KEY sulit di sisi server). Deploy sekarang perlu host yang
// sokong Node/Edge function (cth: Vercel - zero-config utk Next.js), BUKAN
// GitHub Pages/static hosting lagi.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  // Benarkan akses dev server (HMR/live-reload) dari telefon di WiFi yang sama.
  // Tanpa ni, Next.js sekat channel HMR utk origin bukan-localhost, yg
  // merosakkan hydration React - butang/menu nampak tapi onClick tak jalan.
  // Kalau IP laptop berubah (DHCP baru), tukar nilai ni & restart dev server.
  allowedDevOrigins: ["192.168.8.125"],
};

export default nextConfig;
