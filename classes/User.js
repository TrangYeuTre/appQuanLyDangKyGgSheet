import { SiTheirishtimes } from "react-icons/si";
import { v4 as uuidv4 } from "uuid";

export default class User {
  constructor(
    ordinalNumber, // ordinalNumber là số thứ tự nhé
    registerTime,
    name,
    job,
    facebook,
    phone,
    email,
    address,
    childBirthday,
    childClass,
    textBookType,
    childIssues,
    question,
    confirm
  ) {
    this.registerTime = registerTime;
    this.ordinalNumber = ordinalNumber;
    this.name = name;
    this.job = job;
    this.facebook = facebook;
    this.phone = phone;
    this.email = email;
    this.address = address;
    this.childBirthday = childBirthday;
    this.childClass = childClass;
    this.textBookType = textBookType;
    this.childIssues = childIssues;
    this.question = question;
    this.zaloUserName = "";

    this.confirm = confirm;
  }
  id = uuidv4();
  isRegistered = true;
  isPaid = false;
  receivedInvitation = false;
  joinedZaloGroup = false;

  createRemindMessage() {
    const myMessage = `Buổi học của cô Trang đã bắt đầu, anh / chị cân nhắc tham gia nhé.
    Anh / chị vui lòng vào nhóm zalo đã được cung cấp để nhận ID và Password của phòng zoom.
    Xin cảm ơn.`;
    return myMessage;
  }

  createInvitationMessage(zaloGroup) {
    const item1 = "Chào quý PH/GV, mã số tham gia của anh/chị là: ";
    const item2 = this.ordinalNumber.toString();
    let item3 = "";
    if (this.job.toLowerCase().includes("giáo viên")) item3 = "GV";
    if (this.job.toLowerCase().includes("phụ huynh")) item3 = "PH";
    const item4 = this.name;
    const item5 =
      "\n Anh/chị vui lòng tham gia nhóm zalo để tiện thông báo chung: ";
    const item6 = zaloGroup;
    const item7 = `\n Anh/chị vui lòng ghi rõ mã số khi tham gia nhóm zalo và khi tham gia phòng zoom của buổi chia sẻ.Trân trọng!`;
    const result =
      item1 +
      item2 +
      "." +
      item3 +
      "." +
      item4 +
      "\n" +
      item5 +
      item6 +
      "\n" +
      item7;
    return result;
  }

  confirmPaid() {
    this.isPaid = true;
  }
  removePaid() {
    this.isPaid = false;
  }

  confirmInvited() {
    this.receivedInvitation = true;
  }
  removeInvited() {
    this.receivedInvitation = false;
  }

  confirmJoinedZalo() {
    this.joinedZaloGroup = true;
  }
  removeJoinedZalo() {
    this.joinedZaloGroup = true;
  }
  updateZaloUsername(name) {
    if (!name) return;
    this.zaloUserName = name;
  }
  // Thằng này đảm bảo khi một trường bị thiếu, thứ tự keys và values có thể bị
  // xáo trộn không chính xác, nên dùng thằng này cho đúng
  getUserFacebook() {
    const correctFacebookLink =
      this.facebook.toLowerCase().includes("fb.com") ||
      this.facebook.toLowerCase().includes("facebook.com");
    console.log("--- in facebook tôi coi");
    console.log(this.facebook);
    console.log(correctFacebookLink);
    if (correctFacebookLink) {
      return this.facebook;
    }
    let result = "";
    console.log("--- chạy ơ đây chứ")
    for (const key in this) {
      console.log(this[key])
      if (!this[key]) continue;
      const checkValue = this[key].toString();
      if (
        checkValue.toLowerCase().includes("fb.com") ||
        checkValue.toLowerCase().includes("facebook.com")
      ) {
        result = this[key];
        break;
      }
    }
    console.log("--- in facebook tiếp tôi coi ^^^");
    console.log(result);

    return result;
  }
}
