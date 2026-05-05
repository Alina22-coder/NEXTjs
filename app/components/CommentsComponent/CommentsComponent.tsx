import { getAllComments } from "@/app/services/api.service";
import CommentComponent from "../CommentComponent/CommentComponent";

const CommentsComponent = async () => {
  const comments = await getAllComments();

  return (
    <div className="comments">
      {comments.map((comment) => (
        <CommentComponent key={comment.id} comment={comment} />
      ))}
    </div>
  );
};

export default CommentsComponent;
