import mongoose from 'mongoose';

const visitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String },
  purpose: { type: String },
});

export default mongoose.models.Visitor || mongoose.model('Visitor', visitorSchema);