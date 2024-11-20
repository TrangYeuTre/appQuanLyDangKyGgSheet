import { Client } from "pg";

export const createClientPostgres = () => {
  return new Client({
    user: "postgres",
    host: "localhost",
    database: "marketingApp",
    password: "nghiabia",
    port: 5432,
  });
};
