

/** @type { import("drizzle-kit").Config } */
import * as dotenv from 'dotenv';
// Try .env.local first, then fall back to .env
dotenv.config({ path: '.env.local' });
dotenv.config();
const DB_PATH = process.env.NEXT_PUBLIC_DRIZZLE_DB_URL;


export default {
    schema: "./utils/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
      url: DB_PATH,
    },
};
