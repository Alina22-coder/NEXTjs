import { getAllUsers } from "@/app/services/api.service";
import UserComponent from "../UserComponent/UserComponent";

const UsersComponent = async () => {
  const users = await getAllUsers();

  return (
    <div className="users">
      {users.map((user) => (
        <UserComponent key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UsersComponent;
