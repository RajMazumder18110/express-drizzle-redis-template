/** @notice Library imports */
import { defineConfig } from "drizzle-kit";
/// Local imports
import {
  DATABASE_SCHEMA_PATH,
  DATABASE_MIGRATIONS_DIR,
} from "./src/configs/constants";

/** @notice Drizzle configuration */
export default defineConfig({
  schema: DATABASE_SCHEMA_PATH,
  out: DATABASE_MIGRATIONS_DIR,
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://root:root@localhost:5432/pagination_cache_db",
  },
});
