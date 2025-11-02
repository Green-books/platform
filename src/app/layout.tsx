import type { Metadata } from 'next';
import { Inter } from '@next/font/google';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Student Collab - 大学生项目协作平台',
  description: '连接志同道合的大学生，一起完成项目，共同成长',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}