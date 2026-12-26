import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'سند | Sanad',
  description: 'منصة حجز المواعيد الطبية',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
