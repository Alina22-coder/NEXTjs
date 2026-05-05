import { getAllPosts } from "@/app/services/api.service";
import PostComponent from "../PostComponent/PostComponent";

const PostsComponent = async () => {
  const posts = await getAllPosts();

  return (
    <div className="posts">
      {posts.map((post) => (
        <PostComponent key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostsComponent;
