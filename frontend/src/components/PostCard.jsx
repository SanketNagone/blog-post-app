import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { deletePost, toggleLike } from '../services/postService';

const PostCard = ({ post, onPostChanged }) => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const isOwner = user?._id === post?.author?._id;
  const isAdmin = user?.role === 'admin';
  const canManage = isOwner || isAdmin;

  const onToggleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await toggleLike(post._id);
      onPostChanged?.();
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to update like');
    }
  };

  const onDelete = async () => {
    const ok = window.confirm('Delete this post? This action cannot be undone.');
    if (!ok) return;

    try {
      await deletePost(post._id);
      onPostChanged?.();
    } catch (error) {
      alert(error?.response?.data?.message || 'Failed to delete post');
    }
  };

  return (
    <article className="post-card">
      <div className="post-meta">
        <span>{post.author?.name || 'Unknown Author'}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>

      <Link className="post-title" to={`/posts/${post._id}`}>
        {post.title}
      </Link>

      <p className="post-content">{post.content}</p>

      {post.tags?.length > 0 && (
        <div className="tags-wrap">
          {post.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="post-actions">
        <button type="button" className="btn btn-like" onClick={onToggleLike}>
          Like ({post.likes?.length || 0})
        </button>

        <Link className="btn btn-ghost" to={`/posts/${post._id}`}>
          Comments
        </Link>

        {canManage && (
          <>
            <Link className="btn btn-ghost" to={`/edit-post/${post._id}`}>
              Edit
            </Link>
            <button type="button" className="btn btn-danger" onClick={onDelete}>
              Delete
            </button>
          </>
        )}
      </div>
    </article>
  );
};

export default PostCard;
