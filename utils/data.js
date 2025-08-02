import { connectDB } from '../lib/mongodb';
import Log from '../models/Log';
import Visitor from '../models/Visitor';
import { formatDateTime, calculateDuration } from './format';

export async function getLogs() {
  try {
    await connectDB();
    const logs = await Log.find({}).sort({ time: -1 }).limit(20);
    return {
      success: true,
      logs: logs.map(log => ({
        id: log._id,
        visitor: log.visitor,
        time: formatDateTime(log.time),
        status: log.status,
        duration: log.duration,
      })),
    };
  } catch (error) {
    console.error('Get logs error:', error.message);
    return { success: false, logs: [], message: 'Failed to fetch logs' };
  }
}

export async function getVisitors() {
  try {
    await connectDB();
    const visitors = await Visitor.find({}).sort({ name: 1 }).limit(50);
    return {
      success: true,
      visitors: visitors.map(visitor => ({
        id: visitor._id,
        name: visitor.name,
        contact: visitor.contact || 'N/A',
        purpose: visitor.purpose || 'N/A',
      })),
    };
  } catch (error) {
    console.error('Get visitors error:', error.message);
    return { success: false, visitors: [], message: 'Failed to fetch visitors' };
  }
}

export async function saveVisitor(visitor) {
  try {
    if (!visitor.name) {
      return { success: false, message: 'Visitor name is required' };
    }
    await connectDB();
    const newVisitor = new Visitor({
      name: visitor.name,
      contact: visitor.contact || '',
      purpose: visitor.purpose || '',
    });
    await newVisitor.save();
    return {
      success: true,
      message: 'Visitor saved successfully',
      visitor: { id: newVisitor._id, name: newVisitor.name, contact: newVisitor.contact, purpose: newVisitor.purpose },
    };
  } catch (error) {
    console.error('Save visitor error:', error.message);
    return { success: false, message: 'Failed to save visitor' };
  }
}

export async function updateVisitor({ id, name, contact, purpose }) {
  try {
    if (!id || !name) {
      return { success: false, message: 'Visitor ID and name are required' };
    }
    await connectDB();
    const visitor = await Visitor.findById(id);
    if (!visitor) {
      return { success: false, message: 'Visitor not found' };
    }
    visitor.name = name;
    visitor.contact = contact || '';
    visitor.purpose = purpose || '';
    await visitor.save();
    return {
      success: true,
      message: 'Visitor updated successfully',
      visitor: { id: visitor._id, name: visitor.name, contact: visitor.contact, purpose: visitor.purpose },
    };
  } catch (error) {
    console.error('Update visitor error:', error.message);
    return { success: false, message: 'Failed to update visitor' };
  }
}

export async function deleteVisitor(id) {
  try {
    if (!id) {
      return { success: false, message: 'Visitor ID is required' };
    }
    await connectDB();
    const visitor = await Visitor.findByIdAndDelete(id);
    if (!visitor) {
      return { success: false, message: 'Visitor not found' };
    }
    return { success: true, message: 'Visitor deleted successfully' };
  } catch (error) {
    console.error('Delete visitor error:', error.message);
    return { success: false, message: 'Failed to delete visitor' };
  }
}

export async function getReports(startDate, endDate) {
  try {
    await connectDB();
    const query = {};
    if (startDate || endDate) {
      query.time = {};
      if (startDate) query.time.$gte = new Date(startDate);
      if (endDate) query.time.$lte = new Date(endDate);
    }
    const logs = await Log.find(query).sort({ time: -1 }).limit(20);
    return {
      success: true,
      reports: logs.map(log => ({
        id: log._id,
        visitor: log.visitor,
        entryTime: formatDateTime(log.time),
        exitTime: log.status === 'Exited' ? formatDateTime(log.time) : 'N/A',
        duration: log.duration,
      })),
    };
  } catch (error) {
    console.error('Get reports error:', error.message);
    return { success: false, reports: [], message: 'Failed to fetch reports' };
  }
}

export async function saveLog(log) {
  try {
    if (!log.visitorName || !log.entryTime || !log.status) {
      return { success: false, message: 'Missing required log fields' };
    }
    await connectDB();
    const newLog = new Log({
      visitor: log.visitorName,
      time: new Date(log.entryTime),
      status: log.status,
      duration: calculateDuration(log.entryTime, log.status === 'Exited' ? log.entryTime : null),
    });
    await newLog.save();
    return { success: true, message: 'Log saved successfully' };
  } catch (error) {
    console.error('Save log error:', error.message);
    return { success: false, message: 'Failed to save log' };
  }
}