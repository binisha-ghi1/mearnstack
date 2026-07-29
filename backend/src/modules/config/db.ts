import mongoose from "mongoose";
import { MONGO_URL } from "../environmentValidation";

console.log("MONGO_URL:", MONGO_URL);

const connectDb = async () => {
    try {
        await mongoose.connect(String(MONGO_URL));
        console.log("MongoDB connected");
    } catch (error) {
        console.log(error);
    }
};

export default connectDb;