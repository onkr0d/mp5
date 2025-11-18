import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

if (!uri) {
    throw new Error("MONGODB_URI env var not set");
}

const client = new MongoClient(uri);
const clientPromise = client.connect();

export async function getDb(): Promise<Db> {
    const client = await clientPromise;
    const db = dbName ? client.db(dbName) : client.db();
    const collection = db.collection("urls");

    // ensure we have a unique index on alias to prevent duplicates
    await collection.createIndex({ alias: 1 }, { unique: true });

    return db;
}

export type UrlDocument = {
    alias: string;
    target: string;
    createdAt: Date;
};
