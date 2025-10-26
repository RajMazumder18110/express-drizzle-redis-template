/** @notice Library imports */
import { Redis } from "ioredis";
/// Local imports
import { REDIS_CONNECTION_URL } from "@/configs/environment";

/** @notice Redis client */
export const redis = new Redis(REDIS_CONNECTION_URL);
