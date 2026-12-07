import dns from "dns";
import { Collection, Db, MongoClient, ObjectId } from "mongodb";
import type { SubmissionStatus } from "./submission-types";

export type { SubmissionStatus };

function ensurePublicDnsForSrv(uri: string): void {
  if (!uri.startsWith("mongodb+srv://")) return;
  try {
    const servers = dns.getServers();
    const onlyLoopback =
      servers.length === 0 ||
      servers.every((s) => s === "127.0.0.1" || s === "::1");
    if (onlyLoopback) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }
  } catch {
    // Ignore if dns.getServers/setServers is unavailable
  }
}

export interface ContactDocument {
  _id?: ObjectId;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: SubmissionStatus;
  adminNote: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductEnquiryDocument {
  _id?: ObjectId;
  productId: string;
  productName: string;
  productSlug: string;
  categorySlug: string;
  categoryName: string;
  productImage: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: SubmissionStatus;
  adminNote: string;
  createdAt: Date;
  updatedAt: Date;
}

declare global {
  var _pixelStoreMongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not configured in environment variables (.env.local)."
    );
  }
  return uri;
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = getMongoUri();
  ensurePublicDnsForSrv(uri);

  if (!globalThis._pixelStoreMongoClientPromise) {
    const connectClient = async () => {
      const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 8000,
      });
      try {
        return await client.connect();
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (uri.startsWith("mongodb+srv://") && /querySrv/i.test(msg)) {
          dns.setServers(["8.8.8.8", "1.1.1.1"]);
          const retryClient = new MongoClient(uri, {
            serverSelectionTimeoutMS: 8000,
          });
          return await retryClient.connect();
        }
        throw err;
      }
    };

    globalThis._pixelStoreMongoClientPromise = connectClient().catch((err) => {
      globalThis._pixelStoreMongoClientPromise = undefined;
      throw err;
    });
  }

  return globalThis._pixelStoreMongoClientPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB?.trim();
  return dbName ? client.db(dbName) : client.db();
}

export async function getCollections(): Promise<{
  db: Db;
  contacts: Collection<ContactDocument>;
  enquiries: Collection<ProductEnquiryDocument>;
}> {
  const db = await getDatabase();
  return {
    db,
    contacts: db.collection<ContactDocument>("contacts"),
    enquiries: db.collection<ProductEnquiryDocument>("enquiries"),
  };
}
