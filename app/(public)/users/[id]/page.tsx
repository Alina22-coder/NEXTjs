import { FC } from "react";
import { Metadata } from "next";
import { getUserById } from "@/app/services/api.service";

type Props = {
  params: { id: string };
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  const user = await getUserById(id);

  return {
    title: user.name,
  };
};

const UserPageById: FC<Props> = async ({ params }) => {
  const { id } = await params;
  const user = await getUserById(id);

  return (
    <div className="user-id">
      <h1>{user.name}</h1>
      <p>@{user.username}</p>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.website}</p>
    </div>
  );
};

export default UserPageById;
