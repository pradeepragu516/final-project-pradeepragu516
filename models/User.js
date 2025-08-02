import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Security Guard', 'Admin', 'Supervisor'], default: 'Security Guard' },
});

const User = mongoose.models && mongoose.models.User ? mongoose.models.User : mongoose.model('User', userSchema);

export default User;
