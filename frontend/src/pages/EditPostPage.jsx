import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { getPostById, updatePost } from '../services/postService';

const EditPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const res = await getPostById(id);
        const post = res.post;

        const isOwner = post.author?._id === user?._id;
        const isAdmin = user?.role === 'admin';
        if (!isOwner && !isAdmin) {
          navigate('/');
          return;
        }

        setFormData({
          title: post.title || '',
          content: post.content || '',
          tags: post.tags?.join(', ') || '',
        });
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, user, navigate]);

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.content) {
      setError('Title and content are required');
      return;
    }

    try {
      setSubmitting(true);
      await updatePost(id, {
        title: formData.title,
        content: formData.content,
        tags: formData.tags,
      });
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update post');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader text="Loading post editor..." />;

  return (
    <section className="container page-space">
      <div className="editor-card">
        <h1>Edit Post</h1>
        <p>Refine your story and save changes.</p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={onSubmit}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={onChange}
          />

          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            rows="8"
            value={formData.content}
            onChange={onChange}
          />

          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            id="tags"
            name="tags"
            type="text"
            value={formData.tags}
            onChange={onChange}
          />

          <button className="btn btn-solid" type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default EditPostPage;
