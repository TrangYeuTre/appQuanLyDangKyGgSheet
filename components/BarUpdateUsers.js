import {
  getGoogleSheetDatas,
  syncUsersFromGgToJson,
  submitEditedUsers,
} from "@/helper/axios";
import { useDispatch, useSelector } from "react-redux";
import { UserActions } from "@/store/userSlice";
import ProjectInputData from "@/projectInput/input.json";
import { useState, useRef } from "react";
import List from "@/classes/List";

export default function BarUpdateUsers() {
  const dispatch = useDispatch();
  const timeStamp = useSelector((state) => state.users.timeStamp);
  const users = useSelector((state) => state.users.users);
  const sheetData = useSelector((state) => state.users.sheetData);

  const [showMainBar, setShowMainBar] = useState(true);
  const [showSub, setShowSub] = useState(false);
  const [calcPaidUsers, setCalcPaidUsers] = useState({
    amountUsers: 0,
    total: 0,
  });
  const [showPaidUsersTable, setShowPaidUsersTable] = useState(false);
  const [printPaidUserDatas, setPrintPaidUserDatas] = useState([]);
  const [fetching, setFetching] = useState(false);
  const priceRef = useRef();

  const sheetIds = ProjectInputData.GOOGLE_SHEET_ID;
  const range = ProjectInputData.SHEET_RANGE;

  const updateUsersHandler = async () => {
    if (!sheetData.id) return;
    //1. Lấy ds user từ google sheet về
    const users = await getGoogleSheetDatas({
      sheetId: sheetData.id,
      range,
    });
    if (!users) return;
    //2. Xử lý lưu users vào users.json, cập nhật thành viên mới đăng kí (nếu có)
    try {
      setFetching(true);
      const { users: updatedUsers, timeStamp } = await syncUsersFromGgToJson(
        users,
        sheetData.name
      );
      dispatch(UserActions.loadUsers({ users: updatedUsers, timeStamp }));
    } catch (err) {
      console.log(err);
    } finally {
      setFetching(false);
    }
  };

  const submitChangeHandler = async () => {
    try {
      setFetching(true);
      const { users: updatedUsers, timeStamp } = await submitEditedUsers(
        users,
        sheetData.name
      );
      dispatch(UserActions.loadUsers({ users: updatedUsers, timeStamp }));
    } catch (err) {
      console.log(err);
    } finally {
      setFetching(false);
    }
  };

  const chooseSheet = (sheetData) => {
    //1.Clear users đang lưu store ở phiên trước nếu có
    dispatch(UserActions.clearUsers());
    //2. Rồi mới update sheetId để tiến hành load
    dispatch(UserActions.loadSheetId(sheetData));
  };

  const caclMoneyHandler = () => {
    const amountPaidUsers = new List(users).countAmountPaidUsers();
    setCalcPaidUsers((preState) => {
      return { ...preState, amountUsers: amountPaidUsers };
    });
    const price = +priceRef.current.value || 0;
    const total = price * amountPaidUsers;
    setCalcPaidUsers((preState) => {
      return { ...preState, amountUsers: amountPaidUsers, total: total };
    });
  };

  const copyPaidUsersToClipboard = async () => {
    const paidUserDatas = new List(users).getPaidUsers();
    paidUserDatas.forEach((item) => console.log(item));
    // setShowPaidUsersTable((preState) => !preState);
    setShowPaidUsersTable(true);
    setPrintPaidUserDatas(paidUserDatas);
    if (showPaidUsersTable) copyTableToClipboard();
  };

  const copyTableToClipboard = () => {
    // Lấy bảng từ DOM
    const table = document.getElementById("paid-users-table");
    if (!table) return;

    // Tạo vùng chứa cho nội dung copy
    const range = document.createRange();
    range.selectNode(table);

    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const copyPaidUserEmailsToClipboard = async () => {
    const paidUsersList = new List(users);
    await paidUsersList.copyPaidUserEmailsToClipboard();
  };

  return (
    <div className="fixed top-0 left-0 z-40 w-full bg-gray-900">
      <div
        className="fixed top-0 left-0 z-50 w-fit p-2 rounded-md bg-blue-500 cursor-pointer"
        onClick={() => {
          setShowMainBar((preState) => !preState);
        }}
      >
        👀
      </div>
      {showMainBar && (
        <div className="mx-auto p-8">
          <div className="flex-horizental">
            <p> Chọn dự án 🌟: </p>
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
                  {fetching ? "Đang xử lý..." : "Lấy ds đăng kí mới nhất"}
                </button>
                <button
                  className="btn btn-submit !flex-1"
                  type="button"
                  onClick={submitChangeHandler}
                >
                  {fetching ? "Đang xử lý..." : "Cập nhật thay đổi"}
                </button>
              </div>
              <p
                className="text-center hover:opacity-90 cursor-pointer text-yellow-500 mt-4"
                onClick={() => {
                  setShowSub((state) => !state);
                }}
              >
                {showSub ? "Ẩn" : "Hiện phụ"}
              </p>
              <hr />

              {showSub && (
                <>
                  <div className="flex-horizental items-center mt-6">
                    <p>Cập nhật người đăng kí</p>
                    <p className="text-xs italic text-pink-100">
                      RecentUpdate: {timeStamp}
                    </p>
                    <p className="text-sm italic text-red-400">
                      Chú ý: sau khi thao tác với users bên dưới, muốn lưu lại
                      phải bấm nút Cập Nhật Thay Đổi !!!
                    </p>
                  </div>
                  <div className="flex-horizental items-center mt-6">
                    <p>
                      Đã đóng tiền:{" "}
                      <span className="text-red-500 font-bold">
                        {calcPaidUsers.amountUsers}
                      </span>
                    </p>
                    <input
                      ref={priceRef}
                      type="number"
                      min={10000}
                      placeholder="Đơn giá..."
                      defaultValue={10000}
                      className="text-black"
                      step={10000}
                    />
                    <button
                      type="button"
                      className="btn btn-sub"
                      onClick={caclMoneyHandler}
                    >
                      Tính
                    </button>
                    <p>
                      Thành tiền:{" "}
                      <span className="text-red-500 font-bold">
                        {splitViewMoney(calcPaidUsers.total)}
                      </span>
                    </p>
                  </div>
                  <div className="flex-horizental items-center mt-6">
                    <p>Copy danh sách paid users vào clipboard:</p>
                    <button
                      type="button"
                      className="btn btn-submit"
                      onClick={copyPaidUsersToClipboard}
                    >
                      {showPaidUsersTable ? "Chép bảng" : "Ghi users"}
                    </button>
                    <p>Copy danh sách paid user email vào clipboard:</p>
                    <button
                      type="button"
                      className="btn btn-submit"
                      onClick={copyPaidUserEmailsToClipboard}
                    >
                      Ghi paid user emails
                    </button>
                  </div>
                </>
              )}
            </>
          )}
          <hr />
          {/* Bảng in thông tin paid users ở đây */}
          {showSub && showPaidUsersTable && (
            <div className="max-h-[500px] overflow-auto">
              <div
                className="btn btn-sub !w-fit my-1"
                onClick={() => {
                  if (showPaidUsersTable) setShowPaidUsersTable(false);
                }}
              >
                Đóng bảng
              </div>
              <table className="table-auto w-full" id="paid-users-table">
                <thead>
                  <tr className="bg-green-900 border-2">
                    <th>Tên và Mã số</th>
                    <th>Số điện thoại</th>
                    <th>Check</th>
                  </tr>
                </thead>
                <tbody className="border-2">
                  {printPaidUserDatas.map((item) => (
                    <tr key={Math.random()}>
                      <td className="border-2 p-2">{item.codeNnames}</td>
                      <td className="border-2 p-2">{item.phone}</td>
                      <td className="border-2 p-2">.</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const splitViewMoney = (money) => {
  if (!money || !Number.isInteger(parseInt(money))) {
    return "Tiền không hợp lệ";
  }
  let moneyStr = money.toString();
  if (moneyStr.length < 4) {
    return `${moneyStr} đ`;
  }
  //1.000.000.000
  if (moneyStr.length > 3 && moneyStr.length < 7) {
    moneyStr = `${moneyStr.substring(0, moneyStr.length - 3)}.${moneyStr.substr(
      moneyStr.length - 3,
      3
    )}`;
    return `${moneyStr} đ`;
  }
  if (moneyStr.length > 6 && moneyStr.length < 10) {
    moneyStr = `${moneyStr.substring(0, moneyStr.length - 6)}.${moneyStr.substr(
      moneyStr.length - 6,
      3
    )}.${moneyStr.substr(moneyStr.length - 3, 3)}`;
    return `${moneyStr} đ`;
  }
  return "Tiền quá 1 tỷ";
};
const copyContentToClipboard = (content) => {
  navigator.clipboard
    .writeText(content)
    .then(() => {
      console.log("Đã sao chép vào clipboard: " + content);
    })
    .catch((err) => {
      console.error("Không thể sao chép vào clipboard: ", err);
    });
};
