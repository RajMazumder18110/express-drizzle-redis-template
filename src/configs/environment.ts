export const PORT = parseInt(process.env.PORT ?? "3000");
export const NODE_ENV = process.env.NODE_ENV ?? "development";
export const POSTGRES_CONNECTION_URL = process.env
  .POSTGRES_CONNECTION_URL as string;
export const REDIS_CONNECTION_URL = process.env.REDIS_CONNECTION_URL as string;

export const IS_PRODUCTION = NODE_ENV === "production";
export const IS_DEVELOPMENT = NODE_ENV === "development";
