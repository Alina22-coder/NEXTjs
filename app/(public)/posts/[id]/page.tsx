import { FC } from "react";
import { Metadata } from "next";
import { getPostById } from "@/app/services/api.service";

type Props = {
  params: { id: string };
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  const post = await getPostById(id);

  return {
    title: post.title,
  };
};

const PostPageById: FC<Props> = async ({ params }) => {
  const { id } = await params;
  const post = await getPostById(id);

  return (
    <div className="post-id">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
};

export default PostPageById;
