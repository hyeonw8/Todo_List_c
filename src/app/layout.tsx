import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'do it;',
  description: '간편하게 할 일을 기록하고 관리해 보세요.',
  icons: {
    icon: '/images/favicon.svg',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full">{children}</body>
    </html>
  );
}
