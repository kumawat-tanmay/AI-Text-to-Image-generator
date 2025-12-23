import mongoose from 'mongoose';

const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected to DB successfully! 🎉");
  } catch (err) {
    console.error("DB Connection Failed! 😢", err);
    process.exit(1);
  }
};

export default connectToDB;