import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { id, pw, name } = await request.json();

    if (!id || !pw || !name) {
      return NextResponse.json(
        { error: '이름, 아이디, 비밀번호를 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    // N8N 웹훅 URL
    const n8nWebhookUrl = 'https://primary-production-b57a.up.railway.app/webhook/3fcebfbe-3999-406e-b63f-be5d7c7af5e6';

    // N8N 웹훅 POST 요청 호출
    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id,
        pw,
        name,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `N8N 웹훅 호출 실패: ${errorText}` },
        { status: response.status }
      );
    }

    const data = await response.json().catch(() => ({}));

    return NextResponse.json({
      success: true,
      message: 'N8N 워크플로우가 성공적으로 실행되었습니다!',
      data,
    });
  } catch (error) {
    console.error('N8N 웹훅 호출 오류:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

