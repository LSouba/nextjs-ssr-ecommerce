// 产品数据类型定义
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

// 模拟数据库数据
const products: Product[] = [
  {
    id: '1',
    name: '高性能笔记本电脑',
    description: '搭载最新处理器，16GB内存，512GB SSD，适合办公和游戏',
    price: 8999,
    image: 'https://via.placeholder.com/400x300?text=Laptop',
    category: 'electronics',
    stock: 15,
    rating: 4.8,
  },
  {
    id: '2',
    name: '无线蓝牙耳机',
    description: '主动降噪，30小时续航，Hi-Fi音质',
    price: 1299,
    image: 'https://via.placeholder.com/400x300?text=Headphones',
    category: 'electronics',
    stock: 50,
    rating: 4.6,
  },
  {
    id: '3',
    name: '智能手表',
    description: '健康监测，GPS定位，50米防水',
    price: 2499,
    image: 'https://via.placeholder.com/400x300?text=Watch',
    category: 'electronics',
    stock: 30,
    rating: 4.7,
  },
  {
    id: '4',
    name: '运动鞋',
    description: '透气舒适，缓震科技，适合跑步和健身',
    price: 599,
    image: 'https://via.placeholder.com/400x300?text=Shoes',
    category: 'clothing',
    stock: 100,
    rating: 4.5,
  },
  {
    id: '5',
    name: '休闲T恤',
    description: '100%纯棉，多色可选，舒适透气',
    price: 199,
    image: 'https://via.placeholder.com/400x300?text=T-Shirt',
    category: 'clothing',
    stock: 200,
    rating: 4.4,
  },
  {
    id: '6',
    name: '咖啡机',
    description: '全自动，多种咖啡模式，快速加热',
    price: 1999,
    image: 'https://via.placeholder.com/400x300?text=Coffee',
    category: 'home',
    stock: 25,
    rating: 4.9,
  },
];

const categories: Category[] = [
  { id: '1', name: '电子产品', slug: 'electronics' },
  { id: '2', name: '服装', slug: 'clothing' },
  { id: '3', name: '家居', slug: 'home' },
];

// 模拟API延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// SSR数据获取函数 - 获取所有产品
export async function getAllProducts(): Promise<Product[]> {
  // 模拟API调用延迟
  await delay(100);
  return products;
}

// SSR数据获取函数 - 根据ID获取产品
export async function getProductById(id: string): Promise<Product | null> {
  await delay(100);
  return products.find(p => p.id === id) || null;
}

// SSR数据获取函数 - 根据分类获取产品
export async function getProductsByCategory(category: string): Promise<Product[]> {
  await delay(100);
  return products.filter(p => p.category === category);
}

// SSR数据获取函数 - 搜索产品
export async function searchProducts(query: string): Promise<Product[]> {
  await delay(100);
  const lowerQuery = query.toLowerCase();
  return products.filter(
    p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery)
  );
}

// SSR数据获取函数 - 获取所有分类
export async function getAllCategories(): Promise<Category[]> {
  await delay(50);
  return categories;
}

// SSR数据获取函数 - 根据slug获取分类
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  await delay(50);
  return categories.find(c => c.slug === slug) || null;
}

