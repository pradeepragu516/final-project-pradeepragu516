import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  visitor: { type: String, required: true },
  time: { type: Date, required: true },
  status: { type: String, enum: ['Entered', 'Exited'], required: true },
  duration: { type: String },
});

export default (mongoose.models && mongoose.models.Log) ? mongoose.models.Log : mongoose.model('Log', logSchema);
