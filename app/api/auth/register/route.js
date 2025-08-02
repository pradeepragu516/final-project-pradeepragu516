import { NextResponse } from 'next/server';
import { registerUser } from '../../../../utils/auth';

export async function POST(request) {
  try {
    const { name, email, password, role } = await request.json();
    if (!name || !email || !password) {
      return NextResponse.json({ success: false, message: 'Name, email, and password are required' }, { status: 400 });
    }
    const response = await registerUser({ name, email, password, role });
    if (!response.success) {
      return NextResponse.json({ success: false, message: response.message }, { status: 400 });
    }
    return NextResponse.json({ success: true, user: response.user, token: response.token });
  } catch (error) {
    console.error('Register API error:', error);
    // Return detailed error message if available, else generic
    const message = error.message || 'Server error during registration';
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
