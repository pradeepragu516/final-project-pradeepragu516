import mongoose from 'mongoose';

let isConnected = false;

export  const connectDB = async () => {
  if (isConnected) {
    console.log('✅ Using existing MongoDB connection');
    return;
  }

  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    console.error('❌ Error: MONGODB_URI is not defined in D:\\modern fsd pro\\gate\\.env.local. Expected: mongodb://localhost:27017/gateentry');
    throw new Error('Missing MONGODB_URI environment variable. Please define it in .env.local.');
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: 'gateentry',
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    isConnected = true;
    console.log('✅ MongoDB connected successfully to gateentry database');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    throw new Error(`Failed to connect to MongoDB: ${error.message}`);
  }
};