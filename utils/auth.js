import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from '../lib/mongodb';
import User from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'mySuperSecretKey123';

export async function loginUser(email, password) {
  try {
    if (!email || !password) {
      return { success: false, message: 'Email and password are required' };
    }
    await connectDB();
    const user = await User.findOne({ email });
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return { success: false, message: 'Invalid email or password' };
    }
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    return {
      success: true,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token,
    };
  } catch (error) {
    console.error('Login error:', error.message);
    return { success: false, message: 'Server error during login' };
  }
}

export async function registerUser({ name, email, password, role }) {
  try {
    if (!name || !email || !password) {
      return { success: false, message: 'Name, email, and password are required' };
    }
    await connectDB();
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { success: false, message: 'Email already registered' };
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role: role || 'Security Guard' });
    await newUser.save();
    const token = jwt.sign(
      { userId: newUser._id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    return {
      success: true,
      user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role },
      token,
    };
  } catch (error) {
    console.error('Registration error:', error.message);
    return { success: false, message: 'Server error during registration' };
  }
}

export async function getCurrentUser(token) {
  try {
    if (!token) {
      return { success: false, user: null };
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    await connectDB();
    const user = await User.findById(decoded.userId).select('name email role');
    if (!user) {
      return { success: false, user: null };
    }
    return { success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
  } catch (error) {
    console.error('Get user error:', error.message);
    return { success: false, user: null };
  }
}