import { NextResponse } from 'next/server';
import { getAllProducts, searchProducts } from '@/lib/data';

// GET /api/products - 获取所有产品或搜索产品
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  try {
    if (query) {
      // 搜索产品
      const products = await searchProducts(query);
      return NextResponse.json({
        success: true,
        data: products,
        count: products.length,
      });
    } else {
      // 获取所有产品
      const products = await getAllProducts();
      return NextResponse.json({
        success: true,
        data: products,
        count: products.length,
      });
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: '获取产品失败',
      },
      { status: 500 }
    );
  }
}

