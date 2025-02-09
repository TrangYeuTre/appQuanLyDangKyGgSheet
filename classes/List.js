export default class List {
  constructor(users) {
    this.users = users;
  }
  filteredUsers = [];

  sortByOrder(order) {
    if (!this.users || this.users.length === 0) return;
    let usersClone = [...this.users];
    if (order === "Tên A-Z" || !order) {
      usersClone = usersClone.sort((a, b) => (a.name < b.name ? -1 : 1));
    }
    if (order === "Tên Z-A") {
      usersClone = usersClone.sort((a, b) => (a.name > b.name ? -1 : 1));
    }
    if (order === "STT tăng") {
      usersClone = usersClone.sort((a, b) =>
        a.ordinalNumber < b.ordinalNumber ? -1 : 1
      );
    }
    if (order === "STT giảm") {
      usersClone = usersClone.sort((a, b) =>
        a.ordinalNumber > b.ordinalNumber ? -1 : 1
      );
    }
    this.users = usersClone;
    return this;
  }

  filterByOrder(order) {
    if (!this.users || this.users.length === 0) return;
    if (order === "paid") {
      this.filteredUsers = this.users.filter((user) => user.isPaid);
    }
    if (order === "unpaid") {
      this.filteredUsers = this.users.filter((user) => !user.isPaid);
    }

    if (order === "invitation") {
      this.filteredUsers = this.users.filter((user) => user.receivedInvitation);
    }
    if (order === "zalo") {
      this.filteredUsers = this.users.filter((user) => user.joinedZaloGroup);
    }

    if (this.filteredUsers.length > 0) {
      this.filteredUsers = this.filteredUsers.sort((a, b) =>
        a.ordinalNumber < b.ordinalNumber ? -1 : 1
      );
    }

    return this;
  }

  search(input) {
    if (!this.users || this.users.length === 0 || !input) {
      this.filteredUsers = [];
      return this;
    }
    let result = [];
    result = this.users.filter((user) =>
      user.name.toLowerCase().includes(input.toLowerCase())
    );
    if (result.length === 0) {
      result = this.users.filter((user) =>
        user.phone.toLowerCase().includes(input.toLowerCase())
      );
    }
    this.filteredUsers = result;
    return this;
  }

  countAmountPaidUsers() {
    let amount = 0;
    if (!this.users || this.users.length === 0) return 0;
    this.users.forEach((user) => {
      if (user.isPaid) amount++;
    });
    return amount;
  }

  getPaidUsers() {
    let result = [];
    if (!this.users || this.users.length === 0) return [];
    result = this.users.filter((user) => user.isPaid);
    const paidUserDatasForChecking = this.#getPaidUserDatasForChecking(result);
    return paidUserDatasForChecking
  }

  async copyPaidUserEmailsToClipboard() {
    const paidUsers = this.users.filter((user) => user.isPaid);
    const paidUserEmails = paidUsers.map((user) => user.email);
    await navigator.clipboard.writeText(paidUserEmails.join(","));
  }

  #getPaidUserDatasForChecking(paidUsers) {
    let handle = [];
    handle = paidUsers.map((paidUser) => {
      const jobCode = paidUser.job.toLowerCase().includes("phụ huynh")
        ? "PH"
        : "GV";
      const codeNnames =
        paidUser.ordinalNumber + "." + jobCode + "." + paidUser.name;
      const phone = this.#getUserPhone(paidUser);
      return { codeNnames, phone };
    });
    return handle
  }
  // Tìm số điện thoại, method này fix lỗi khi file excel bị xáo thứ tự dẫn đến key và value không
  // match nhau
  #getUserPhone(user) {
    const trimPhone = user.phone.trim()
    const isCurrentPhoneCorrect = this.#checkValidPhone(trimPhone);
    if (isCurrentPhoneCorrect) return trimPhone;

    let result = "";
    for (const key in user) {
      const checkValue = user[key].toString().trim();
      if (this.#checkValidPhone(checkValue)) {
        result = checkValue;
        break;
      }
    }
    return result;
  }
  #checkValidPhone(phone) {
    const currentPhone = phone.toString().trim();
    return (
      (currentPhone.length === 10 || currentPhone.length === 11) &&
      !isNaN(currentPhone.slice(-3))
    );
  }
}
