import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '🎲 لودو اسبارك | Ludo Spark',
  description: 'العب لودو اسبارك أونلاين مع أصدقائك بدعوة فورية وغرف صوتية حماسية!',
  openGraph: {
    title: '🎲 لودو اسبارك | Ludo Spark',
    description: 'العب لودو اسبارك أونلاين مع أصدقائك بدعوة فورية وغرف صوتية حماسية!',
    type: 'website',
    locale: 'ar_EG',
  },
  twitter: {
    card: 'summary_large_image',
    title: '🎲 لودو اسبارك | Ludo Spark',
    description: 'العب لودو اسبارك أونلاين مع أصدقائك بدعوة فورية وغرف صوتية حماسية!',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased min-h-screen bg-[#031020] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
