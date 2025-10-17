import mongoose from "mongoose";

const connectDB = async () => {
    try {

        const conn = await mongoose.connect(process.env.MONGO_URL);

        console.log(`MongoDB connected: ${conn.connection.host}`.cyan.underline.bold);
        
    } catch (error) {
        console.log(`error in mongoose ${error}`.red.underline.bold);
    }
}

export default connectDB;
