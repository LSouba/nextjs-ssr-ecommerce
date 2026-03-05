import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next.js SSR电商平台',
  description: '基于Next.js服务端渲染的现代化电商平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="header">
          <div className="container">
            <Link href="/" className="logo">
              <h1>NextShop</h1>
            </Link>
            <nav className="nav">
              <Link href="/">首页</Link>
              <Link href="/products">所有产品</Link>
              <Link href="/categories/electronics">电子产品</Link>
              <Link href="/categories/clothing">服装</Link>
              <Link href="/categories/home">家居</Link>
            </nav>
          </div>
        </header>
        <main className="main">{children}</main>
        <footer className="footer">
          <div className="container">
            <p>&copy; 2024 NextShop. 基于Next.js SSR构建</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

