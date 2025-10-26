/** @notice Library imports */
import { defineConfig } from "drizzle-kit";
/// Local imports
import {
  DATABASE_SCHEMA_PATH,
  DATABASE_MIGRATIONS_DIR,
} from "./src/configs/constants";
import { POSTGRES_CONNECTION_URL } from "@/configs/environment";

/** @notice Drizzle configuration */
export default defineConfig({
  schema: DATABASE_SCHEMA_PATH,
  out: DATABASE_MIGRATIONS_DIR,
  dialect: "postgresql",
  dbCredentials: {
    url: POSTGRES_CONNECTION_URL,
  },
});
