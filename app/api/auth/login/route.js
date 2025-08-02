import { NextResponse } from 'next/server';
import { loginUser } from '../../../../utils/auth.js';

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ success: false, message: 'Email and password are required' }, { status: 400 });
    }
    const response = await loginUser(email, password);
    if (!response.success) {
      return NextResponse.json({ success: false, message: response.message }, { status: 401 });
    }
    return NextResponse.json({ success: true, user: response.user, token: response.token });
  } catch (error) {
    console.error('Login API error:', error.message);
    return NextResponse.json({ success: false, message: 'Server error during login' }, { status: 500 });
  }
}