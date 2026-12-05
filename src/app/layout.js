import "./globals.css";

export const metadata = {
  title: "AYLANA — Chiqindidan qiymatga",
  description: "Chiqindilarni yig‘ish va qayta ishlash uchun raqamli platforma demo konsepti.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uz"
      data-type="software"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
