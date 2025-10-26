/** @notice Library imports */
import { Client as Postgres } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
/// Local imports
import * as schema from "@/schemas";
import { POSTGRES_CONNECTION_URL } from "@/configs/environment";

/** @notice Database client */
export const postgres = new Postgres(POSTGRES_CONNECTION_URL);
export const database = drizzle({ client: postgres, schema });
