/** @notice Local imports */
import { todosTable } from "../tables/todosTable";

type OmitDefaults<T> = Omit<T, "id" | "cursor" | "createdAt" | "updatedAt">;
type BooleanKeys<T> = {
  [K in keyof T]: true;
};

export type PaginationMetadata = {
  rowsCount: number;
  prevCursor: string | null;
  nextCursor: string | null;
};
export type PaginatedResult<T> = {
  data: T;
  metadata: PaginationMetadata;
};

export type Todo = typeof todosTable.$inferSelect;
export type GetTodoPayload = Pick<Todo, "id">;
export type CreateTodoPayload = Omit<OmitDefaults<Todo>, "isCompleted">;
export type UpdateTodoPayload = Pick<Todo, "id"> & Partial<CreateTodoPayload>;

export type GetTodosPayload = {
  cursor?: string;
  orderBy?: "asc" | "desc";
  filter?: Partial<BooleanKeys<Pick<Todo, "isCompleted">>>;
};
