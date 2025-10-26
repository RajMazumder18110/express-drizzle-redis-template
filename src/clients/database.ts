/** @notice Library imports */
import { drizzle } from "drizzle-orm/node-postgres";
/// Local imports
import * as schema from "@/schemas";
import { POSTGRES_CONNECTION_URL } from "@/configs/environment";

/** @notice Database client */
export const database = drizzle(POSTGRES_CONNECTION_URL, { schema });
