import { IPost } from "@/app/models/IPost";
import { FC } from "react";
import Link from "next/link";

type PostPropType = {
  post: IPost;
};
const PostComponent: FC<PostPropType> = ({ post }) => {
  return (
    <div className="post">
      <Link href={"/posts/" + post.id.toString()}>
        {post.id} - {post.title}
      </Link>
    </div>
  );
};

export default PostComponent;
