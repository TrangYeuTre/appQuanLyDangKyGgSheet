import { FaFacebookMessenger } from "react-icons/fa";
import { SiZigbee, SiCashapp } from "react-icons/si";
import { useState } from "react";
import React from "react";
import User from "@/classes/User";
import { useSelector } from "react-redux";
import Image from "next/image";

export default function UsersListItem({ user, triggerStatusOneUser }) {
  const [showDetail, setShowDetail] = useState(false);
  const [message, setMessage] = useState("");
  const [zaloGroupQr, setZaloGroupQr] = useState("");
  const sheetData = useSelector((state) => state.users.sheetData);

  if (!user) return null;

  const userInstance = new User(
    user.ordinalNumber,
    user.registerTime,
    user.name,
    user.job,
    user.facebook,
    user.phone,
    user.email,
    user.address,
    user.childBirthday,
    user.childClass,
    user.textBookType,
    user.childIssues,
    user.question
  );

  const triggerStatusOneUserHandler = (userId, type) => {
    triggerStatusOneUser(userId, type);
  };

  const sendMessageHandler = () => {
    setMessage(userInstance.createInvitationMessage(sheetData.zaloGroup));
    setZaloGroupQr(sheetData.zaloGroupQr);
    document
      .getElementById(`box-message-${user.id}`)
      .scrollIntoView({ behavior: "smooth" });
    window.scrollBy(0, -3);
  };

  const goToUserFacebook = () => {
    setMessage("");
    const userFacebook = userInstance.getUserFacebook();
    if (userFacebook) {
      window.open(userFacebook, "_blank");
    }
  };

  const sendRemindMessageHandler = () => {
    setMessage(userInstance.createRemindMessage());
    document
      .getElementById(`box-message-${user.id}`)
      .scrollIntoView({ behavior: "smooth" });
    window.scrollBy(0, -3);
  };

  const checkZaloAccount = () => {
    const zaloWebUrl = userInstance.getZaloWebLink();
    if (zaloWebUrl) {
      window.open(zaloWebUrl, "_blank");
    }
  };

  function selectParagraphText() {
    const para = document.getElementById(`message-${user.id}`);
    if (para) {
      const range = document.createRange();
      range.selectNodeContents(para);

      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }

  return (
    <div className="flex-vertical !gap-2 p-3 rounded-xl bg-gray-700">
      {/* Show */}
      <div className="flex-horizental items-center">
        <p id={`user-ordinal-number-${user.ordinalNumber}`}>
          No: {user.ordinalNumber || "Lỗi"}
        </p>
        <p className="text-2xl">{user.name || "Lỗi"}</p>
        <div className="flex-horizental mx-6">
          <label className={user.receivedInvitation && "high-light-label"}>
            <FaFacebookMessenger size={30} />
          </label>
          <label className={user.joinedZaloGroup && "high-light-label"}>
            <SiZigbee size={30} />
          </label>
          <label className={user.isPaid && "high-light-label"}>
            <SiCashapp size={30} />
          </label>
        </div>
        <div className="flex flex-row flex-wrap gap-4">
          <button
            type="button"
            className="btn btn-main"
            onClick={triggerStatusOneUserHandler.bind(this, user.id, "paid")}
          >
            Đóng tiền
          </button>
          <button
            type="button"
            className="btn btn-main"
            onClick={triggerStatusOneUserHandler.bind(this, user.id, "zalo")}
          >
            Đã zalo
          </button>
          <button
            type="button"
            className="btn btn-main"
            onClick={triggerStatusOneUserHandler.bind(
              this,
              user.id,
              "invitation"
            )}
          >
            Đã thông
          </button>
          <button
            type="button"
            className="btn btn-main"
            onClick={sendMessageHandler.bind()}
          >
            Gởi Message
          </button>
          <button
            type="button"
            className="btn btn-main"
            onClick={sendRemindMessageHandler}
          >
            Nhắc học
          </button>
          <button
            type="button"
            className="btn btn-main"
            onClick={checkZaloAccount}
          >
            Check Zalo
          </button>
        </div>
      </div>
      <hr
        className="!border-2 !border-gray-600"
        id={`box-message-${user.id}`}
      />
      {/* Hide */}
      <div>
        <p
          className="text-center text-sm italic cursor-pointer
           hover:text-blue-300"
          onClick={() => {
            setShowDetail((preState) => !preState);
          }}
        >
          {!showDetail ? "Xem thông tin chi tiết" : "Ẩn"}
        </p>
        {showDetail && (
          <ul className="flex-vertical">
            <li>
              Facebook:{" "}
              <span className="text-green-400 ml-4">{user.facebook}</span>
            </li>
            <li>
              Phone: <span className="text-green-400 ml-4">{user.phone}</span>
            </li>
            <li>
              Công việc: <span className="text-green-400 ml-4">{user.job}</span>
            </li>
            <li>
              Địa chỉ:{" "}
              <span className="text-green-400 ml-4">{user.address}</span>
            </li>
            <li>
              Câu hỏi:{" "}
              <span className="text-green-400 ml-4">{user.question}</span>
            </li>
            <li>
              Năm sinh trẻ:{" "}
              <span className="text-green-400 ml-4">{user.childBirthday}</span>
            </li>
            <li>
              Trẻ học lớp:{" "}
              <span className="text-green-400 ml-4">{user.childClass}</span>
            </li>
            <li>
              Trẻ học đầu sách:{" "}
              <span className="text-green-400 ml-4">{user.textBookType}</span>
            </li>
            <li>
              Trẻ có khó khăn:{" "}
              <span className="text-green-400 ml-4">{user.childIssues}</span>
            </li>
          </ul>
        )}
      </div>
      {message && (
        <div className="bg-purple-900 text-gray-50 p-4 rounded-xl">
          <p id={`message-${user.id}`}>{message}</p>
          {zaloGroupQr && (
            <Image
              src={zaloGroupQr}
              alt="Hình QR code nhóm zalo"
              width={300}
              height={400}
              unoptimized
            />
          )}

          <div className="flex flex-row gap-8 mt-4">
            <button
              type="button"
              className="btn btn-sub"
              onClick={selectParagraphText}
            >
              Phủ text
            </button>
            <button
              type="button"
              className="btn btn-sub"
              onClick={goToUserFacebook}
            >
              Đến facebook khách 🥶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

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

// const createInvitationMessage = (user, sheetData) => {
//   const userInstance = new User(
//     user.ordinalNumber,
//     user.registerTime,
//     user.name,
//     user.job,
//     user.address,
//     user.childBirthday,
//     user.childClass,
//     user.textBookType,
//     user.childIssues,
//     user.question
//   );
//   return userInstance.createInvitationMessage(sheetData.zaloGroup);
// };
