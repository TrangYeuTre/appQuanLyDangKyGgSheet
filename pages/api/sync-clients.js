import {
  createClientPostgres,
  convertFolderToCreateAt,
  checkValidEmail,
  checkValidPhone,
} from "@/helper/uti";

//QUAN TRỌNG: CÁC file json chỉ đặt trong một folder 1 cấp thì logic bên dưới mới ok
export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const client = createClientPostgres();
      await client.connect();

      //1.Lấy danh sách items trong data store
      const listFiles = await getDataStoreListFiles();
      //2. Đọc từng items và tổng hợp data
      let datas = [];
      let courseMembersData = [];
      const handle = listFiles.map(async (file) => {
        const { data: readData, courseMembersData: membersData } =
          await readFileAndGetFileDatas(file);
        datas = [...datas, ...readData];
        courseMembersData = [...courseMembersData, ...membersData];
      });
      await Promise.all(handle);
      //3. Map từng data và ghi vào bảng thôi
      if (datas.length > 0) {
        const handle2 = datas.map(async (data) => {
          if (
            data.name &&
            data.email &&
            checkValidEmail(data.email) &&
            checkValidPhone(data.phone)
          ) {
            const insertQuery = `insert into clients(name,email,address,phone,facebook,role) 
            values($1,$2,$3,$4,$5,$6);`;
            const insertValues = [
              data.name,
              data.email,
              data.address,
              data.phone.toString().trim(),
              data.facebook,
              data.role,
            ];
            await client.query(insertQuery, insertValues);
          }
        });
        await Promise.all(handle2);
      }
      if (courseMembersData.length > 0) {
        const handle3 = courseMembersData.map(async (data) => {
          if (checkValidEmail(data.client_email)) {
            const insertQuery = `insert into courseMembers(joinAt,status,course_name,client_email) 
            values($1,$2,$3,$4)`;
            const insertValues = [
              data.joinAt,
              data.status,
              data.course_name,
              data.client_email,
            ];
            await client.query(insertQuery, insertValues);
          }
        });
        await Promise.all(handle3);
      }
      //4. Xong thì ngắt kết nối
      await client.end();
      return res.status(200).json({
        message: "Đồng bộ clients thành công. ⛳️⛳️⛳️",
        data: datas,
      });
    } catch (err) {
      console.log(err);
      return res
        .status(500)
        .json({ message: "Lỗi đồng bộ clients 💥💥💥", data: err });
    }
  }
}

import fs from "fs/promises";
import path from "path";

const readFileAndGetFileDatas = async ({ name = "", folder = "" }) => {
  const filePath = path.join(process.cwd(), "dataStore", folder, name);
  const handle = await fs.readFile(filePath, "utf-8");
  const convertedData = JSON.parse(handle);
  if (!Array.isArray(convertedData)) return [];
  const data = convertedData.map((item) => {
    return {
      name: item.name || "",
      email: item.email || "",
      address: item.address || "",
      phone: item.phone || "",
      facebook: item.facebook || "",
      role: item.job || "",
    };
  });
  const courseMembersData = convertedData.map((item) => {
    return {
      joinAt: convertFolderToCreateAt(folder),
      status: item.isPaid ? "paid" : "joined",
      course_name: name,
      client_email: item.email,
    };
  });
  return { data, courseMembersData };
};

const getDataStoreListFiles = async () => {
  let result = [];
  const dataStorePath = getItemsPath();
  const folders = await fs.readdir(dataStorePath);
  const handle = folders.map(async (folderName) => {
    if (folderName !== ".DS_Store") {
      const files = await fs.readdir(getItemsPath(folderName));
      files.forEach((file) => result.push({ name: file, folder: folderName }));
    }
  });
  await Promise.all(handle);
  return result;
};
const getItemsPath = (folder = "") => {
  return path.join(process.cwd(), "dataStore", folder);
};
