/** @notice Local imports */
import { todosTable } from "../tables/todosTable";

type OmitDefaults<T> = Omit<T, "id" | "cursor" | "createdAt" | "updatedAt">;

export type Todo = typeof todosTable.$inferSelect;
export type GetTodoPayload = Pick<Todo, "id">;
export type CreateTodoPayload = Omit<OmitDefaults<Todo>, "isCompleted">;
export type UpdateTodoPayload = Pick<Todo, "id"> & Partial<CreateTodoPayload>;
