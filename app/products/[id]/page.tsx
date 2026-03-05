import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductById, getAllProducts } from '@/lib/data';
import type { Product } from '@/lib/data';

// 生成静态参数 - 用于静态生成优化
export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({
    id: product.id,
  }));
}

// 生成元数据 - SEO优化
export async function generateMetadata({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProductById(params.id);

  if (!product) {
    return {
      title: '产品未找到',
    };
  }

  return {
    title: `${product.name} - NextShop`,
    description: product.description,
  };
}

// 产品详情页 - SSR + 动态路由
export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  // 服务端获取产品数据
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link href="/">首页</Link> / <Link href="/products">产品</Link> /{' '}
        {product.name}
      </div>

      <div className="product-detail">
        <div className="product-detail-content">
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="product-detail-image"
            />
          </div>
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <div className="product-detail-price">
              ¥{product.price.toLocaleString()}
            </div>
            <div className="product-rating" style={{ fontSize: '1.2rem' }}>
              ⭐ {product.rating} / 5.0
            </div>
            <p className="product-detail-description">{product.description}</p>

            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-label">分类</span>
                <span className="meta-value">
                  {product.category === 'electronics'
                    ? '电子产品'
                    : product.category === 'clothing'
                    ? '服装'
                    : '家居'}
                </span>
              </div>
              <div className="meta-item">
                <span className="meta-label">库存</span>
                <span className="meta-value">{product.stock} 件</span>
              </div>
            </div>

            <button className="btn" style={{ width: '100%', marginTop: '1rem' }}>
              加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

