import { NextResponse } from 'next/server';
import { authConfigured, authorized } from '@/lib/auth';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const required = process.env.NODE_ENV === 'production' || authConfigured();
  const isAuthorized = !required || authorized(request);
  const userName = isAuthorized
    ? (process.env.USER_NAME || process.env.NEXT_PUBLIC_USER_NAME || '').trim()
    : '';
  return NextResponse.json({ required, authorized: isAuthorized, userName });
}
