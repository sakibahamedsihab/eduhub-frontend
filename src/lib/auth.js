import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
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
  database: mongodbAdapter(client.db('resource-hub')),
  user: {
    additionalFields: {
      role: {
        type: "string"
      },
      gradeLevel: {
        type: "string",
        required: false
      }
    }
  },
  emailAndPassword: {
    enabled: true,
  },
});
