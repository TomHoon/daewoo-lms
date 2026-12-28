import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'DaewooHRD',
  description: 'DaewooHRD 직업훈련기관 관리자 시스템',
};

export const viewport: Viewport = {
  themeColor: '#f5f7fb',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
