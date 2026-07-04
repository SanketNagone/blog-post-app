import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { addComment, getCommentsByPost, removeComment } from '../services/commentService';
import { getPostById, toggleLike } from '../services/postService';

const SinglePostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPostAndComments = async () => {
    try {
      setLoading(true);
      setError('');

      const [postRes, commentsRes] = await Promise.all([
        getPostById(id),
        getCommentsByPost(id),
      ]);

      setPost(postRes.post);
      setComments(commentsRes.comments || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostAndComments();
  }, [id]);

  const onToggleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const res = await toggleLike(id);
      setPost(res.post);
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to update like');
    }
  };

  const onCommentSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!commentText.trim()) return;

    try {
      await addComment({ postId: id, text: commentText });
      setCommentText('');
      await fetchPostAndComments();
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to add comment');
    }
  };

  const onDeleteComment = async (commentId) => {
    try {
      await removeComment(commentId);
      setComments((prev) => prev.filter((item) => item._id !== commentId));
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to delete comment');
    }
  };

  if (loading) return <Loader text="Loading post..." />;

  if (error) {
    return (
      <section className="container page-space">
        <div className="alert-error">{error}</div>
      </section>
    );
  }

  if (!post) return null;

  return (
    <section className="container page-space">
      <article className="single-post-card">
        <div className="post-meta">
          <span>{post.author?.name || 'Unknown Author'}</span>
          <span>{new Date(post.createdAt).toLocaleString()}</span>
        </div>

        <h1>{post.title}</h1>
        <p>{post.content}</p>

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
        </div>
      </article>

      <section className="comments-card">
        <h2>Comments ({comments.length})</h2>

        <form className="comment-form" onSubmit={onCommentSubmit}>
          <textarea
            rows="3"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
          />
          <button className="btn btn-solid" type="submit">
            Add Comment
          </button>
        </form>

        <div className="comment-list">
          {comments.length === 0 && <p className="helper-text">No comments yet.</p>}

          {comments.map((comment) => {
            const isOwner = user?._id === comment.userId?._id;
            const isAdmin = user?.role === 'admin';

            return (
              <article key={comment._id} className="comment-item">
                <div className="comment-head">
                  <strong>{comment.userId?.name || 'Anonymous'}</strong>
                  <span>{new Date(comment.createdAt).toLocaleString()}</span>
                </div>
                <p>{comment.text}</p>

                {(isOwner || isAdmin) && (
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onDeleteComment(comment._id)}
                  >
                    Delete
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </section>
  );
};

export default SinglePostPage;
