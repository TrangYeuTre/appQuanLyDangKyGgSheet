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

  searchByName(input) {
    if (!this.users || this.users.length === 0 || !input) {
      this.filteredUsers = [];
      return this;
    }
    const searched = this.users.filter((user) =>
      user.name.toLowerCase().includes(input.toLowerCase())
    );
    this.filteredUsers = searched;
    return this;
  }
}
