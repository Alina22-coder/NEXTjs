import { FC } from "react";
import { Metadata } from "next";
import { getCommentById } from "@/app/services/api.service";

type Props = {
  params: { id: string };
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  const comment = await getCommentById(id);

  return {
    title: comment.name,
  };
};

const CommentPageById: FC<Props> = async ({ params }) => {
  const { id } = await params;
  const comment = await getCommentById(id);

  return (
    <div className="comment-id">
      <h1>{comment.name}</h1>
      <p>{comment.email}</p>
      <p>{comment.body}</p>
    </div>
  );
};

export default CommentPageById;
