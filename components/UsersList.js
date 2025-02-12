import UsersListTool from "./UsersList-Tools";
import UsersListItem from "./UsersList-Item";
import SearchBar from "./SearchBar";
import { useState, useEffect, useMemo } from "react";
import List from "@/classes/List";
import { useDispatch } from "react-redux";
import { UserActions } from "@/store/userSlice";

export default function UsersList({ users }) {
  const dispatch = useDispatch();
  const [usersRender, setUsersRender] = useState([]);
  const [filterdUsersRender, setFilteredUsersRender] = useState([]);
  const myUsersList = new List(users);
  console.log(users);
  useEffect(() => {
    setUsersRender(myUsersList.users);
    setFilteredUsersRender(myUsersList.filteredUsers);
  }, [users]);

  const doSortHandler = (order) => {
    const sortedMyUsers = myUsersList.sortByOrder(order);
    setUsersRender(sortedMyUsers.users);
    clearFilteredUsersRender();
  };

  const doFilterHandler = (order) => {
    const filteredMyUsers = myUsersList.filterByOrder(order);
    setFilteredUsersRender(filteredMyUsers.filteredUsers);
  };

  const triggerStatusOneUser = (userId, type) => {
    dispatch(UserActions.triggerStatusOneUser({ userId, type }));
  };

  const clearFilteredUsersRender = () => {
    setFilteredUsersRender([]);
  };

  const getKeySearchAndFilterUsers = (key) => {
    const searchedMyUsers = myUsersList.search(key);
    setFilteredUsersRender(searchedMyUsers.filteredUsers);
  };

  if (!users || users.length === 0) return <p>Danh sách người đăng kí trống</p>;

  return (
    <div className="flex-vertical">
      <UsersListTool doSort={doSortHandler} doFilter={doFilterHandler} />
      <SearchBar getKey={getKeySearchAndFilterUsers} />
      <hr />
      <ul className="flex-vertical">
        {filterdUsersRender.length === 0 &&
          usersRender.map((user) => (
            <li key={user.id}>
              <UsersListItem
                user={user}
                triggerStatusOneUser={triggerStatusOneUser}
              />
            </li>
          ))}
        {filterdUsersRender.length > 0 &&
          filterdUsersRender.map((user) => (
            <li key={user.id} id={user.id}>
              <UsersListItem
                user={user}
                triggerStatusOneUser={triggerStatusOneUser}
              />
            </li>
          ))}
        <li id="bottom-of-list-users"></li>
      </ul>
    </div>
  );
}
