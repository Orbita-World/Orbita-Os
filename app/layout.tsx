import "./globals.css";
export const metadata = { title: "ORBITA", description: "Describe an idea. Shape it into a website." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
