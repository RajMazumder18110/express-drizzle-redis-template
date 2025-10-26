/** @notice Library imports */
import {
  boolean,
  index,
  pgTable,
  serial,
  text,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
/// Local imports
import { timestamps } from "@/schemas/common";

export const todosTable = pgTable(
  "todos",
  {
    /// Core fields
    id: uuid("id").primaryKey().defaultRandom(),
    cursor: serial("cursor").notNull().unique(),

    /// Todo fields
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    isCompleted: boolean("isCompleted").notNull().default(false),

    // Timestamps
    ...timestamps,
  },

  /// Additional table compartments
  (table) => [
    /// Unique indexes
    uniqueIndex("todos_cursor_idx").on(table.cursor),

    /// Filter indexes
    index("todos_title_idx").on(table.title),
    index("todos_isCompleted_idx").on(table.isCompleted),
    index("todos_createdAt_idx").on(table.createdAt),
  ]
);
