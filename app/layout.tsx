import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Pelita Hati · Ilmu bersumber untuk warga kerja",
    template: "%s · Pelita Hati",
  },
  description:
    "Rujukan agama bersumber rasmi, chatbot yang jujur tentang batasnya, serta ilmu teknologi dan etika kerja untuk warga kerja Malaysia.",
};

export const viewport: Viewport = {
  themeColor: "#0b6b4f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
