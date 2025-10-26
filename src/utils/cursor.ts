/** @notice Local imports */
import { DEFAULT_PAGINATION_PAGE_SIZE } from "@/configs/constants";

type CursorBuildPayload<T extends { cursor: number }> = {
  data: T[];
  count: number;
  cursor?: number;
};

export const encodeCursor = (cursor: number): string => {
  return Buffer.from(cursor.toString()).toString("base64url");
};

export const decodeCursor = (encodedCursor: string): number => {
  const decoded = Buffer.from(encodedCursor, "base64url").toString("utf-8");
  return parseInt(decoded, 10);
};

export const buildPaginatedResult = <T extends { cursor: number }>(
  payload: CursorBuildPayload<T>
) => {
  /// Extract payload
  const { data, count, cursor } = payload;
  /// Check if there's more data than the page size
  const hasMore = data.length > DEFAULT_PAGINATION_PAGE_SIZE;
  /// Build and return paginated result
  return {
    data: data.slice(0, DEFAULT_PAGINATION_PAGE_SIZE),
    metadata: {
      rowsCount: count,
      prevCursor: cursor
        ? encodeCursor(cursor - DEFAULT_PAGINATION_PAGE_SIZE)
        : null,
      nextCursor: hasMore
        ? data.at(-2)?.cursor
          ? encodeCursor(data.at(-2)!.cursor)
          : null
        : null,
    },
  };
};
