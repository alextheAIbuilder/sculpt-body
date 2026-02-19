import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sculpt Body Studio | Body Contouring Clinic",
  description:
    "Transform your body with cutting-edge contouring treatments. CoolSculpting, Laser Lipo, RF Skin Tightening, EMSculpt & more. Book your free consultation today.",
  keywords:
    "body contouring, CoolSculpting, laser lipo, EMSculpt, body sculpting, fat reduction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
