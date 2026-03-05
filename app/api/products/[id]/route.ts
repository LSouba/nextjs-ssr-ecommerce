import { NextResponse } from 'next/server';
import { getProductById } from '@/lib/data';

// GET /api/products/[id] - 获取单个产品
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = await getProductById(params.id);

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: '产品未找到',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: product,
    });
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

