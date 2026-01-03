import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema ({
  title: String,
  description: String,
  category: String,
  author: String,
  authorImg: String,
  imageUrl: String,
  owner: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false},
  createdAt: {type: Date, default: Date.now},
  updatedAt: {type: Date},
});

export default mongoose.models.Blog || mongoose.model ('Blog', BlogSchema);
