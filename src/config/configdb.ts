import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  const uri: string = process.env.MONGODB_URI || 'mongodb://localhost:27017/node_fulltask';
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    } as mongoose.ConnectOptions);
    console.log('MongoDB connection established.');
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error);
    process.exitCode = 1;
  }
};

export default connectDB;
