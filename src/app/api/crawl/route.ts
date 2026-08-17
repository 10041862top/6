import { NextRequest, NextResponse } from 'next/server';
import { fetchAndFilterTenders } from '@/lib/crawler/services/tender-service';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const keyword = searchParams.get('keyword');

  if (!keyword) {
    return NextResponse.json({ error: 'Keyword is required' }, { status: 400 });
  }

  try {
    const data = await fetchAndFilterTenders(keyword);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
