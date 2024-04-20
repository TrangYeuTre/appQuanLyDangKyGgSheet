import BarUpdateUsers from "./BarUpdateUsers";
import BarUpdateUsersGhost from "./BarUpdateUsersGhost";
import UsersList from "./UsersList";
import { useSelector } from "react-redux";

export default function ManageUsers() {
  const users = useSelector((state) => state.users.users);
  const sheetData = useSelector((state) => state.users.sheetData);

  return (
    <section className="content-wrapper">
      <BarUpdateUsers />
      <BarUpdateUsersGhost />
      {sheetData.id && (
        <>
          <hr />
          <UsersList users={users} />
        </>
      )}
    </section>
  );
}
