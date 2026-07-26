import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";

let client;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClient) {
    global._mongoClient = new MongoClient(process.env.MONGODB_URI);
  }
  client = global._mongoClient;
} else {
  client = new MongoClient(process.env.MONGODB_URI);
}

export const auth = betterAuth({
  database: client.db('resource-hub'),
  emailAndPassword: {
    enabled: true,
  },
});
