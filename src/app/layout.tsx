import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/shared/components/Providers';
import '@/styles/globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Taweewat Kornpetch | Software Developer',
  description:
    'Software Developer with 6+ years experience in React, Next.js, Angular. Agile & Full-stack oriented. View portfolio and work experience.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
