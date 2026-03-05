'use client';

import { useEffect } from 'react';
import Link from 'next/link';

// 错误边界组件 - 客户端组件
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('产品详情页错误:', error);
  }, [error]);

  return (
    <div className="container">
      <div className="error">
        <h2>加载产品时出错</h2>
        <p>{error.message || '发生了未知错误'}</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
          <button onClick={reset} className="btn">
            重试
          </button>
          <Link href="/products" className="btn btn-secondary">
            返回产品列表
          </Link>
        </div>
      </div>
    </div>
  );
}

