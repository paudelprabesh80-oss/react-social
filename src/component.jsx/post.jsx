import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { Postlist } from "../store.jsx/post-list-store";

const Post = ({ post }) => {
  const { deletepost } = useContext(Postlist);

  if (!post) return null; 

  return (
    <div className="card" style={{ width: "18rem", marginBottom: "10px" }}>
      <div className="card-body">
        <h5 className="card-title">{post.title ?? "No title"}</h5>
        <p className="card-text">{post.body ?? "No content"}</p>
        <p>
          <strong>User ID:</strong> {post.userId ?? "N/A"}
        </p>

        <span
          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
          onClick={() => deletepost(post.id)}
        >
          <MdDelete />
        </span>

       <p>👍 Likes: {post.reactions.likes}</p>
<p>👎 Dislikes: {post.reactions.dislikes}</p>

        </div>
      </div>
    
  );
};

export default Post;
