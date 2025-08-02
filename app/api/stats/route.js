import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import {connectDB} from '../../../lib/mongodb';
import Log from '../../../models/Log';

const JWT_SECRET = process.env.JWT_SECRET || 'mySuperSecretKey123';

export async function GET(request) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    jwt.verify(token, JWT_SECRET);
    await connectDB();
    const logs = await Log.find({}).sort({ time: -1 }).limit(20);
    const stats = [
      { title: 'Today\'s Entries', value: logs.filter(log => log.status === 'Entered').length },
      { title: 'Active Visitors', value: logs.filter(log => log.status === 'Entered' && !log.duration).length },
      { title: 'Total Logs', value: logs.length },
      { title: 'Security Alerts', value: logs.filter(log => log.visitor.toLowerCase().includes('alert')).length },
    ];
    return NextResponse.json({ success: true, stats });
  } catch (error) {
    console.error('Fetch stats error:', error.message);
    return NextResponse.json({ success: false, message: 'Server error fetching stats' }, { status: 500 });
  }
}