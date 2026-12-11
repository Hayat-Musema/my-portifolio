import mongoose from "mongoose";

let connection = globalThis.mongooseConnection;

if (!connection) {
  connection = globalThis.mongooseConnection = { promise: null, instance: null };
}

export default async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("Missing MONGODB_URI environment variable.");

  if (connection.instance) return connection.instance;

  if (!connection.promise) {
    connection.promise = mongoose.connect(mongoUri).then((mongooseInstance) => mongooseInstance);
  }

  try {
    connection.instance = await connection.promise;
  } catch (error) {
    connection.promise = null;
    throw error;
  }

  return connection.instance;
}
