import Link from 'next/link';
import { getProductsByCategory, getCategoryBySlug, getAllCategories } from '@/lib/data';
import type { Product } from '@/lib/data';

// 生成静态参数
export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

// 分类产品页 - SSR + 动态路由
export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = await getCategoryBySlug(params.slug);
  const products = await getProductsByCategory(params.slug);

  if (!category) {
    return (
      <div className="container">
        <div className="error">
          <h2>分类未找到</h2>
          <Link href="/products" className="btn">
            返回产品列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="breadcrumb">
        <Link href="/">首页</Link> / {category.name}
      </div>

      <div className="category-header">
        <h1>{category.name}</h1>
        <p>共找到 {products.length} 个产品</p>
      </div>

      {products.length === 0 ? (
        <div className="loading">
          <p>该分类下暂无产品</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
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

