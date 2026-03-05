import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container">
      <div className="error" style={{ padding: '5rem 2rem' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          抱歉，您访问的页面不存在
        </p>
        <Link href="/" className="btn">
          返回首页
        </Link>
      </div>
    </div>
  );
}

