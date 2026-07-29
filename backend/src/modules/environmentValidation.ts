import dotenv from "dotenv";

dotenv.config({ path: "backend/.env" });

export const MONGO_URL = process.env.MONGO_URL;