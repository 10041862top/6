import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url');

  if (!url) {
    return new NextResponse('Missing URL parameter', { status: 400 });
  }

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7',
      },
    });

    if (!response.ok) {
      return new NextResponse(`Failed to fetch from target URL. Status: ${response.status}`, { status: response.status });
    }

    let html = await response.text();

    // Inject <base> tag to fix relative links (CSS, images, js)
    const baseTag = '<base href="https://web.pcc.gov.tw">';
    if (html.includes('<head>')) {
      html = html.replace('<head>', `<head>\n${baseTag}`);
    } else if (html.includes('<HEAD>')) {
      html = html.replace('<HEAD>', `<HEAD>\n${baseTag}`);
    } else {
      html = `${baseTag}\n${html}`;
    }

    // Force hide some useless top banners from pcc to make iframe look cleaner
    const hideCss = `<style>
      #top { display: none !important; }
      #header { display: none !important; }
      #footer { display: none !important; }
      body { padding: 0 !important; margin: 0 !important; background: #fff !important; }
    </style>`;
    html = html.replace('</head>', `${hideCss}</head>`).replace('</HEAD>', `${hideCss}</HEAD>`);

    const headers = new Headers();
    headers.set('Content-Type', 'text/html; charset=utf-8');
    // Deliberately DO NOT copy X-Frame-Options or Content-Security-Policy
    
    return new NextResponse(html, {
      status: 200,
      headers: headers,
    });
  } catch (error: any) {
    console.error('Proxy Error:', error);
    return new NextResponse('Internal Server Error fetching proxy: ' + error.message, { status: 500 });
  }
}
