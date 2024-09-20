import User from "@/classes/User";
import axios from "axios";

export const getGoogleSheetDatas = async ({ sheetId, range }) => {
  try {
    const response = await axios.post("/api/get-data-googlesheet", {
      sheetId,
      range,
    });
    const users = convertGgSheetDatasToUsers(response.data.data || []);
    return sortUsersByCordinal(users);
  } catch (err) {
    console.log(err);
  }
};

const convertGgSheetDatasToUsers = (datas) => {
  let users = [];
  if (!datas || datas.length === 0) return users;
  console.log(datas[1]);
  for (let i = 0; i < datas.length; i++) {
    if (i === 0) continue;
    const newUser = new User(
      i,
      datas[i][0],
      datas[i][1],
      datas[i][2],
      datas[i][3],
      datas[i][4],
      datas[i][5],
      datas[i][6],
      datas[i][7],
      datas[i][8],
      datas[i][9],
      datas[i][10],
      datas[i][11],
      datas[i][12]
    );
    users.push(newUser);
  }
  return users;
};

export const sortUsersByCordinal = (users) => {
  if (!users || users.length === 0) return;
  return users.sort((a, b) => (a.ordinalNumber < b.ordinalNumber ? -1 : 1));
};

export const syncUsersFromGgToJson = async (sheetUsers, sheetName) => {
  try {
    const response = await axios.post("/api/sync-users-from-ggsheet-to-json", {
      sheetUsers,
      sheetName,
    });
    console.log(response);
    return {
      users: response.data.data,
      timeStamp: response.data.timeStamp || "",
    };
  } catch (err) {
    console.log(err);
  }
};

export const submitEditedUsers = async (users, sheetName) => {
  if (!users || !sheetName) return;
  try {
    const response = await axios.post("/api/updated-users-from-ui-to-json", {
      updatedUsers: users,
      sheetName: sheetName,
    });
    const timeStamp = new Date().toISOString();
    return {
      users: response.data.data,
      timeStamp,
    };
  } catch (err) {
    console.log(err);
  }
};
