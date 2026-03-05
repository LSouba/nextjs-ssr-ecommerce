import Link from 'next/link';
import { getAllProducts } from '@/lib/data';
import type { Product } from '@/lib/data';
import AnimatedTitle from './components/AnimatedTitle';

// 首页 - 使用SSR获取数据
export default async function HomePage() {
  // 服务端获取数据 - 这会在服务器端执行
  const products = await getAllProducts();
  const featuredProducts = products.slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container">
          <AnimatedTitle text="欢迎来到NextShop" />
          <p>基于Next.js服务端渲染的现代化电商平台</p>
        </div>
      </section>

      <div className="container">
        <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>精选产品</h2>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/products" className="btn">
            查看所有产品
          </Link>
        </div>
      </div>
    </>
  );
}

// 产品卡片组件
function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">¥{product.price.toLocaleString()}</span>
          <span className="product-rating">⭐ {product.rating}</span>
        </div>
      </div>
    </Link>
  );
}

