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

const createInvitationMessage = (user, sheetData) => {
  const userInstance = new User(
    user.ordinalNumber,
    user.registerTime,
    user.name,
    user.job,
    user.address,
    user.childBirthday,
    user.childClass,
    user.textBookType,
    user.childIssues,
    user.question
  );
  return userInstance.createInvitationMessage(sheetData.zaloGroup);
};
