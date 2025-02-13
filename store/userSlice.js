import { createSlice } from "@reduxjs/toolkit";

const initState = {
  users: [],
  timeStamp: "",
  sheetData: { name: "", id: "", zaloGroup: "", zaloGroupQr: "" },
};

const UserSlice = createSlice({
  name: "users",
  initialState: initState,
  reducers: {
    loadUsers(state, action) {
      const { users, timeStamp } = action.payload;
      state.users = users;
      state.timeStamp = timeStamp;
    },
    clearUsers(state) {
      state.users = [];
      state.timeStamp = "";
    },

    triggerStatusOneUser(state, action) {
      const { userId, type } = action.payload;
      const cloneUsers = [...state.users];
      const targetUser = findUserById(cloneUsers, userId);
      if (targetUser) {
        if (type === "paid") targetUser.isPaid = !targetUser.isPaid;
        if (type === "zalo")
          targetUser.joinedZaloGroup = !targetUser.joinedZaloGroup;
        if (type === "invitation")
          targetUser.receivedInvitation = !targetUser.receivedInvitation;
      }
      state.users = cloneUsers;
    },
    loadSheetId(state, action) {
      const {
        name = "",
        id = "",
        zaloGroup = "",
        zaloGroupQr = "",
      } = action.payload;
      state.sheetData = { name, id, zaloGroup, zaloGroupQr };
    },
    clearSheetId(state) {
      state.sheetData = { name: "", id: "", zaloGroup: "", zaloGroupQr: "" };
    },
  },
});

const findUserById = (users, userId) => {
  const user = users.find((user) => user.id === userId);
  if (!user) return null;
  return user;
};

export const UserActions = UserSlice.actions;

export default UserSlice;
