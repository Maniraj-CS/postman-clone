import mongoose from "mongoose";


declare global {
  // TypeScript singleton for globalThis
  var _mongoClientPromise: Promise<typeof mongoose> | undefined;
}

const MONGO_URL = process.env.MONGO_URL|| "mongodb+srv://sonupandit982585_db_user:ObVBZC1dKYQ5EXLU@cluster0.jbzod4m.mongodb.net/?appName=Cluster0";
if (!MONGO_URL) throw new Error("Please define MONGO_URL in .env");

let clientPromise: Promise<typeof mongoose>;

if (!globalThis._mongoClientPromise) {
  clientPromise = mongoose.connect(MONGO_URL);
  globalThis._mongoClientPromise = clientPromise;
} else {
  clientPromise = globalThis._mongoClientPromise;
}

export default clientPromise;

