import {
  getGoogleSheetDatas,
  syncUsersFromGgToJson,
  submitEditedUsers,
} from "@/helper/axios";
import { useDispatch, useSelector } from "react-redux";
import { UserActions } from "@/store/userSlice";
import ProjectInputData from "@/projectInput/input.json";

export default function BarUpdateUsers() {
  const dispatch = useDispatch();
  const timeStamp = useSelector((state) => state.users.timeStamp);
  const users = useSelector((state) => state.users.users);
  const sheetData = useSelector((state) => state.users.sheetData);

  // const sheetIds = process.env.GOOGLE_SHEET_ID;
  // const range = process.env.SHEET_RANGE;

  const sheetIds = ProjectInputData.GOOGLE_SHEET_ID;
  const range = ProjectInputData.SHEET_RANGE;

  const updateUsersHandler = async () => {
    if (!sheetData.id) return;
    //1. Lấy ds user từ google sheet về
    const users = await getGoogleSheetDatas({
      sheetId: sheetData.id,
      range,
    });
    //2. Xử lý lưu users vào users.json, cập nhật thành viên mới đăng kí (nếu có)
    const { users: updatedUsers, timeStamp } = await syncUsersFromGgToJson(
      users,
      sheetData.name
    );
    dispatch(UserActions.loadUsers({ users: updatedUsers, timeStamp }));
  };

  const submitChangeHandler = async () => {
    const { users: updatedUsers, timeStamp } = await submitEditedUsers(
      users,
      sheetData.name
    );
    dispatch(UserActions.loadUsers({ users: updatedUsers, timeStamp }));
  };

  const chooseSheet = (sheetData) => {
    //1.Clear users đang lưu store ở phiên trước nếu có
    dispatch(UserActions.clearUsers());
    //2. Rồi mới update sheetId để tiến hành load
    dispatch(UserActions.loadSheetId(sheetData));
  };

  return (
    <div className="fixed top-0 left-0 z-40 w-full bg-gray-900">
      <div className="max-w-6xl mx-auto p-8">
        <div className="flex-horizental">
          <p>Chọn dự án 🌟: </p>
          {sheetIds.length > 0 &&
            sheetIds.map((item) => (
              <button
                id={item.id}
                key={item.id}
                className={`btn btn-main !flex-1 ${
                  sheetData.id === item.id && "btn-main-active"
                }`}
                onClick={chooseSheet.bind(this, item)}
              >
                {item.name}
              </button>
            ))}
        </div>
        <hr />
        {sheetData.id && (
          <>
            <div className="flex-horizental">
              <p>Thao tác: </p>
              <button
                className="btn btn-refresh !flex-1"
                type="button"
                onClick={updateUsersHandler}
              >
                Lấy ds đăng kí mới nhất
              </button>
              <button
                className="btn btn-submit !flex-1"
                type="button"
                onClick={submitChangeHandler}
              >
                Cập nhật thay đổi
              </button>
            </div>
            <div className="flex-horizental items-center mt-6">
              <p>Cập nhật người đăng kí</p>
              <p className="text-xs italic text-pink-100">
                RecentUpdate: {timeStamp}
              </p>
              <p className="text-sm italic text-red-400">
                Chú ý: sau khi thao tác với users bên dưới, muốn lưu lại phải
                bấm nút Cập Nhật Thay Đổi !!!
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
