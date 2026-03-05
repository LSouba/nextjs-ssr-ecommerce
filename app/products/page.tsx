import Link from 'next/link';
import { getAllProducts } from '@/lib/data';
import type { Product } from '@/lib/data';

// 产品列表页 - SSR
export default async function ProductsPage() {
  // 服务端获取所有产品数据
  const products = await getAllProducts();

  return (
    <div className="container">
      <div className="category-header">
        <h1>所有产品</h1>
        <p>共找到 {products.length} 个产品</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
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

