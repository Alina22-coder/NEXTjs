import { FC } from "react";
import { IUser } from "@/app/models/IUser";
import Link from "next/link";

type UserPropType = {
  user: IUser;
};

const UserComponent: FC<UserPropType> = ({ user }) => {
  return (
    <div className="user">
      <Link href={"/users/" + user.id.toString()}>
        {user.id} - {user.name}
      </Link>
    </div>
  );
};

export default UserComponent;
