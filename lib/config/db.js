import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error (
      'Please define the MONGODB_URI environment variable inside .env.local'
    );
  }
  try {
    const conn = await mongoose.connect (mongoUri);

    console.log (`MongoDB Connected`);
  } catch (error) {
    console.error (`Error: ${error.message}`);
    process.exit (1);
  }
};

export default connectDB;
