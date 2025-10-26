/** @notice Library imports */
import { and, asc, count, desc, eq, gt } from "drizzle-orm";
/// Local imports
import type {
  Todo,
  GetTodoPayload,
  CreateTodoPayload,
  UpdateTodoPayload,
  GetTodosPayload,
  PaginatedResult,
} from "@/schemas/types";
import { database } from "@/clients";
import { todosTable } from "@/schemas";
import { buildPaginatedResult, decodeCursor } from "@/utils/cursor";
import { DEFAULT_PAGINATION_PAGE_SIZE } from "@/configs/constants";

export class TodosService {
  constructor() {
    this.constructor.bind(this);
  }

  public async find(
    payload: GetTodosPayload
  ): Promise<PaginatedResult<Todo[]>> {
    /// Extract payload
    const { cursor, filter } = payload;
    /// Cursor condition
    const decodedCursor = cursor ? decodeCursor(cursor) : undefined;
    const cursorCondition = decodedCursor
      ? gt(todosTable.cursor, decodedCursor)
      : undefined;

    /// Order by condition
    const orderByCondition =
      payload.orderBy === "asc"
        ? asc(todosTable.createdAt)
        : desc(todosTable.createdAt);

    /// Filter condition
    const filterCondition = filter?.isCompleted
      ? eq(todosTable.isCompleted, true)
      : undefined;

    /// Combined where conditions
    const whereConditions = and(cursorCondition, filterCondition);

    const txResult = await database.transaction(async (tx) => {
      const data = await tx.query.todosTable.findMany({
        where: whereConditions,
        orderBy: orderByCondition,
        limit: DEFAULT_PAGINATION_PAGE_SIZE + 1,
      });

      const [rowsCount] = await tx
        .select({ count: count() })
        .from(todosTable)
        .where(whereConditions);

      return {
        todos: data,
        count: rowsCount?.count || 0,
      };
    });

    return buildPaginatedResult({
      cursor: decodedCursor,
      data: txResult.todos,
      count: txResult.count,
    });
  }

  public async findById(payload: GetTodoPayload): Promise<Todo | null> {
    /// Extract payload
    const { id: todoId } = payload;

    const data = await database.query.todosTable.findFirst({
      where: eq(todosTable.id, todoId),
    });
    return data ?? null;
  }

  public async save(payload: CreateTodoPayload): Promise<string | null> {
    /// Extract payload
    const { title, description } = payload;

    const [insertedRow] = await database
      .insert(todosTable)
      .values({ title, description })
      .returning({
        id: todosTable.id,
      });

    return insertedRow?.id ?? null;
  }

  public async update(payload: UpdateTodoPayload): Promise<string | null> {
    /// Extract payload
    const { id: todoId, title, description } = payload;

    const [updatedRow] = await database
      .update(todosTable)
      .set({ title, description })
      .where(eq(todosTable.id, todoId))
      .returning({
        id: todosTable.id,
      });

    return updatedRow?.id ?? null;
  }
}
