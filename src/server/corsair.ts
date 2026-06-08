import "dotenv/config";
import { Pool } from "pg";
import { createCorsair } from "corsair";
import { github } from "@corsair-dev/github";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const corsair = createCorsair({
  plugins: [
    github({
  authType: "api_key",
  credentials: {
    token: process.env.GITHUB_TOKEN!,
  },
})
  ],
  database: pool,
  kek: process.env.CORSAIR_KEK!,
});