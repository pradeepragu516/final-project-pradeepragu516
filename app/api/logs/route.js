import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { saveLog } from '../../../utils/data';

const JWT_SECRET = process.env.JWT_SECRET || 'mySuperSecretKey123';

export async function POST(request) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    try {
      jwt.verify(token, JWT_SECRET);
    } catch (verifyError) {
      console.error('JWT verification error:', verifyError);
      return NextResponse.json({ success: false, message: 'Invalid token' }, { status: 401 });
    }
    const { visitorName, entryTime, status } = await request.json();
    if (!visitorName || !entryTime || !status) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }
    const response = await saveLog({ visitorName, entryTime, status });
    if (!response.success) {
      console.error('Save log failed:', response.message);
      return NextResponse.json({ success: false, message: response.message }, { status: 400 });
    }
    return NextResponse.json({ success: true, message: 'Log created successfully' });
  } catch (error) {
    console.error('Create log error:', error);
    return NextResponse.json({ success: false, message: 'Server error creating log' }, { status: 500 });
  }
}
