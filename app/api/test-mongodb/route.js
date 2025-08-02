import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ success: true, message: 'MongoDB connection successful' });
  } catch (error) {
    console.error('MongoDB test connection error:', error.message);
    return NextResponse.json({ success: false, message: `Failed to connect to MongoDB: ${error.message}` }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, email, password, role } = await request.json();
    if (!name || !email || !password) {
      return NextResponse.json({ success: false, message: 'Name, email, and password are required' }, { status: 400 });
    }
    await connectDB();
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ success: false, message: 'Email already exists' }, { status: 400 });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role: role || 'Security Guard' });
    await newUser.save();
    return NextResponse.json({ success: true, message: 'Test user added successfully' });
  } catch (error) {
    console.error('Add test user error:', error.message);
    return NextResponse.json({ success: false, message: `Failed to add test user: ${error.message}` }, { status: 500 });
  }
}