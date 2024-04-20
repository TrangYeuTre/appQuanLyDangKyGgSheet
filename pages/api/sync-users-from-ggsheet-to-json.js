import fs from "fs";
import path from "path";
import { sortUsersByCordinal } from "@/helper/axios";
import slugify from "slugify";

const handler = async (req, res) => {
  const { sheetUsers, sheetName } = req.body;
  const sheetNameSlug = slugify(sheetName);
  console.log("---tên sheet slug");
  console.log(sheetNameSlug);
  if (req.method === "POST") {
    initCreateUsersJson(sheetNameSlug);

    const currentUsersJsonData = readUsersJsonData(sheetNameSlug);
    if (!currentUsersJsonData) {
      writeDatasToUsersJson(sheetUsers, sheetNameSlug);
      writeDatasToTimeStampJson();
      console.log("------ghi mới data");
      const timeStamp = readTimeStampJsonData();
      res
        .status(200)
        .json({ message: "Ghi mới data", data: sheetUsers, timeStamp });
    } else {
      //Xử lý so sánh, tạo lại data update rồi mới ghi vào
      const updatedUsers = compareAndCreateUpdatedData({
        jsonUsers: currentUsersJsonData,
        sheetUsers,
      });
      // console.log("---check here");
      // console.log(updatedUsers);
      writeDatasToUsersJson(updatedUsers, sheetNameSlug);
      writeDatasToTimeStampJson();
      console.log("------ghi đè data");
      const timeStamp = readTimeStampJsonData();
      res
        .status(200)
        .json({ message: "Ghi đè data", data: updatedUsers, timeStamp });
    }
  }
};

export default handler;

const initCreateUsersJson = (sheetName) => {
  const isExisSheetNameJson = checkExistPath(sheetName);
  if (isExisSheetNameJson) return;
  fs.writeFileSync(path.join(process.cwd(), "data", `${sheetName}.json`), "");
  console.log("---tạo mới .json chứ");
};

const checkExistPath = (sheetName) => {
  return fs.existsSync(path.join(process.cwd(), "data", `${sheetName}.json`));
};

const readUsersJsonData = (name) => {
  const usersJsonPath = getUsersJsonPath(name);
  const usersData = fs.readFileSync(usersJsonPath, "utf-8");
  if (usersData) {
    return sortUsersByCordinal(JSON.parse(usersData));
  } else {
    return null;
  }
};

const writeDatasToUsersJson = (users, sheetName) => {
  const usersJsonPath = getUsersJsonPath(sheetName);
  const updatedData = JSON.stringify(sortUsersByCordinal(users));
  fs.writeFileSync(usersJsonPath, updatedData);
};
const getUsersJsonPath = (name) => {
  return path.join(process.cwd(), "data", `${name}.json`);
};

const compareAndCreateUpdatedData = ({ jsonUsers, sheetUsers }) => {
  //TODO: quan trọng, thằng gg sheets không được xóa dòng, có xóa user thì dùng gạch bỏ thôiÏ
  //1. Lấy ordinalNubmer cuối cùng của thằng jsonUsers
  const lastOrdinalNumberJsonUsers =
    +jsonUsers[jsonUsers.length - 1].ordinalNumber || 0;
  //2. Dùng thằng ordinalNumber này làm dk đẻ filter sheetUsers từ nó trở đi
  const recentNewUsers = sheetUsers.filter(
    (user) => user.ordinalNumber > lastOrdinalNumberJsonUsers
  );
  if (recentNewUsers.length === 0) return jsonUsers;
  //3. Gộp 2 mảng để có magnr update data mới nhất
  const updatedDataUsers = [...jsonUsers, ...recentNewUsers];
  //   console.log(typeof updatedDataUsers);
  return updatedDataUsers;
};

const writeDatasToTimeStampJson = () => {
  const usersJsonPath = getTimeStampJsonPath();
  const updatedData = JSON.stringify(new Date());
  fs.writeFileSync(usersJsonPath, updatedData);
};
const readTimeStampJsonData = () => {
  const usersJsonPath = getTimeStampJsonPath();
  const usersData = fs.readFileSync(usersJsonPath, "utf-8");
  return usersData;
};

const getTimeStampJsonPath = () => {
  return path.join(process.cwd(), "data", "timeStamp.json");
};
