import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema ({
  name: {type: String, trim: true, required: true},
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
  },
  password: {type: String, required: true, minlength: 6},
  role: {type: String, enum: ['user', 'admin'], default: 'user'},
  createdAt: {type: Date, default: Date.now},
});


UserSchema.pre ('save', async function () {
  if (!this.isModified ('password')) return;

  const salt = await bcrypt.genSalt (10);
  this.password = await bcrypt.hash (this.password, salt);
});

// Compare password
UserSchema.methods.matchPassword = async function (candidatePassword) {
  return bcrypt.compare (candidatePassword, this.password);
};

export default mongoose.models.User || mongoose.model ('User', UserSchema);
