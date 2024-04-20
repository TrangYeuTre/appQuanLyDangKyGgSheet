import fs from "fs";
import path from "path";
import { sortUsersByCordinal } from "@/helper/axios";
import slugify from "slugify";

const handler = async (req, res) => {
  const { updatedUsers, sheetName } = req.body;
  const sheetNameSlug = slugify(sheetName);
  if (req.method === "POST") {
    writeDatasToUsersJson(updatedUsers, sheetNameSlug);
    res.status(200).json({
      message: "Ghi đè data sau chỉnh sửa thành công",
      data: updatedUsers,
    });
  }
};

export default handler;

const writeDatasToUsersJson = (users, sheetName) => {
  const usersJsonPath = getUsersJsonPath(sheetName);
  const updatedData = JSON.stringify(sortUsersByCordinal(users));
  fs.writeFileSync(usersJsonPath, updatedData);
};

const getUsersJsonPath = (name) => {
  return path.join(process.cwd(), "data", `${name}.json`);
};
