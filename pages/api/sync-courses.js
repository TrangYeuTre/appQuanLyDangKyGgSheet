import { createClientPostgres, convertFolderToCreateAt } from "@/helper/uti";

//QUAN TRỌNG: CÁC file json chỉ đặt trong một folder 1 cấp thì logic bên dưới mới ok
export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const client = createClientPostgres();
      //1.Lấy danh sách items trong data store
      const dataStoreItems = await getDataStoreItems();
      //2. Kết nối đến sql postgress
      await client.connect();
      //3. Lặp từng item, kiểm tra xem nó đã tồn tại chưa, có thì cho qua, chưa thì thêm mới vào
      const handle = dataStoreItems.map(async (item) => {
        //3.1. Tìm trong bảng courses xem item có name và createAt đã tồn tại chưa
        const findOneQuery = `select * from courses where name=$1 and createAt=$2 `;
        const valueFind = [item.name, item.createAt];
        const result = await client.query(findOneQuery, valueFind);
        if (
          !result ||
          !Array.isArray(result.rows) ||
          result.rows.length === 0
        ) {
          //Khi này mới thêm mới khóa học vào db sql
          const insertOneQuery = `insert into courses(name,createAt) 
          values($1,$2)`;
          const valueInsert = [item.name, item.createAt];
          await client.query(insertOneQuery, valueInsert);
        }
      });
      await Promise.all(handle);
      await client.end();
      return res
        .status(200)
        .json({ message: "Đồng bộ khóa học thành công. ⛳️⛳️⛳️" });
    } catch (err) {
      console.log(err);
      return res
        .status(500)
        .json({ message: "Lỗi đồng bộ courses 💥💥💥", data: err });
    }
  }
}

import fs from "fs/promises";
import path from "path";

const getDataStoreItems = async () => {
  const result = [];
  const dataStorePath = getItemsPath();
  const folders = await fs.readdir(dataStorePath);

  for (const folder of folders) {
    if (folder !== ".DS_Store") {
      const items = await fs.readdir(getItemsPath(folder));
      items.forEach((item) => {
        const name = item.replace(".json", "");
        const createAt = convertFolderToCreateAt(folder);
        result.push({
          name,
          createAt,
        });
      });
    }
  }
  return result;
};
const getItemsPath = (folder = "") => {
  return path.join(process.cwd(), "dataStore", folder);
};
