/** @notice library imports */
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-zod";
import { z, type ZodString } from "zod";
/// Local imports
import { todosTable } from "@/schemas";

const todosSchema = {
  id: () => z.uuid(),
  title: (schema: ZodString) => schema.min(3).max(255),
  description: (schema: ZodString) => schema.max(1000),
};

export const createTodoValidator = createInsertSchema(
  todosTable,
  todosSchema
).pick({ title: true, description: true });

export const updateTodoValidator = createUpdateSchema(
  todosTable,
  todosSchema
).pick({ title: true, description: true });

export const getTodoIdValidator = createSelectSchema(
  todosTable,
  todosSchema
).pick({ id: true });
