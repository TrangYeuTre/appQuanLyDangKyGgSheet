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

export const convertFolderToCreateAt = (folder) => {
  const createAt = `${folder.substring(4, folder.length)}-${folder.substring(
    2,
    4
  )}-${folder.substring(0, 2)}`;
  return createAt;
};

export const checkValidEmail = (email) => {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};
export const checkValidPhone = (phone) => {
  if (!phone) return false;
  return (
    phone.toString().trim().length === 10 ||
    phone.toString().trim().length === 11
  );
};
