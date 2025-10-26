/** @notice Library imports */
import { timestamp, serial } from "drizzle-orm/pg-core";

export const cursor = serial("cursor").notNull().unique();

export const timestamps = {
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
};
