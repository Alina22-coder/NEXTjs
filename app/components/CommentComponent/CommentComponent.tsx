import { IComment } from "@/app/models/IComment";
import { FC } from "react";
import Link from "next/link";

type CommentPropType = {
  comment: IComment;
};

const CommentComponent: FC<CommentPropType> = ({ comment }) => {
  return (
    <div>
      <Link href={"/comments/" + comment.id.toString()}>
        {comment.id} - {comment.name}
      </Link>
    </div>
  );
};

export default CommentComponent;
