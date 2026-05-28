import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Malatya Beyaz Eşya Servisi | Malatya Soğutma Teknik Servis",
  description: "Malatya'da beyaz eşya, soğutma, klima ve yedek parça teknik servis hizmeti.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}