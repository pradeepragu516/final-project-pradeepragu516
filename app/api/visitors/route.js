import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '../../../lib/mongodb';
import Visitor from '../../../models/Visitor';

const JWT_SECRET = process.env.JWT_SECRET || 'mySuperSecretKey123';

// Get all visitors
export async function GET(request) {
  try {
    await connectDB();
    const visitors = await Visitor.find({}).sort({ name: 1 }).limit(50);
    return NextResponse.json({
      success: true,
      visitors: visitors.map(visitor => ({
        id: visitor._id,
        name: visitor.name,
        contact: visitor.contact || 'N/A',
        purpose: visitor.purpose || 'N/A',
      })),
    });
  } catch (error) {
    console.error('Get visitors error:', error.message);
    return NextResponse.json({ success: false, message: 'Failed to fetch visitors' }, { status: 500 });
  }
}

// Create a new visitor
export async function POST(request) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    jwt.verify(token, JWT_SECRET);
    const { name, contact, purpose } = await request.json();
    if (!name) {
      return NextResponse.json({ success: false, message: 'Visitor name is required' }, { status: 400 });
    }
    await connectDB();
    const newVisitor = new Visitor({
      name,
      contact: contact || '',
      purpose: purpose || '',
    });
    await newVisitor.save();
    return NextResponse.json({
      success: true,
      message: 'Visitor created successfully',
      visitor: { id: newVisitor._id, name: newVisitor.name, contact: newVisitor.contact, purpose: newVisitor.purpose },
    });
  } catch (error) {
    console.error('Create visitor error:', error.message);
    return NextResponse.json({ success: false, message: `Failed to create visitor: ${error.message}` }, { status: 500 });
  }
}

// Update a visitor
export async function PUT(request) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    jwt.verify(token, JWT_SECRET);
    const { id, name, contact, purpose } = await request.json();
    if (!id || !name) {
      return NextResponse.json({ success: false, message: 'Visitor ID and name are required' }, { status: 400 });
    }
    await connectDB();
    const visitor = await Visitor.findById(id);
    if (!visitor) {
      return NextResponse.json({ success: false, message: 'Visitor not found' }, { status: 404 });
    }
    visitor.name = name;
    visitor.contact = contact || '';
    visitor.purpose = purpose || '';
    await visitor.save();
    return NextResponse.json({
      success: true,
      message: 'Visitor updated successfully',
      visitor: { id: visitor._id, name: visitor.name, contact: visitor.contact, purpose: visitor.purpose },
    });
  } catch (error) {
    console.error('Update visitor error:', error.message);
    return NextResponse.json({ success: false, message: `Failed to update visitor: ${error.message}` }, { status: 500 });
  }
}

// Delete a visitor
export async function DELETE(request) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    jwt.verify(token, JWT_SECRET);
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ success: false, message: 'Visitor ID is required' }, { status: 400 });
    }
    await connectDB();
    const visitor = await Visitor.findByIdAndDelete(id);
    if (!visitor) {
      return NextResponse.json({ success: false, message: 'Visitor not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Visitor deleted successfully' });
  } catch (error) {
    console.error('Delete visitor error:', error.message);
    return NextResponse.json({ success: false, message: `Failed to delete visitor: ${error.message}` }, { status: 500 });
  }
}