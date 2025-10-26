declare module "bun" {
  interface Env {
    /// Optional Environment Variables
    PORT?: string;
    NODE_ENV?: "development" | "production" | "test";

    /// Mandatory Environment Variables
    REDIS_CONNECTION_URL: string;
    POSTGRES_CONNECTION_URL: string;
  }
}
