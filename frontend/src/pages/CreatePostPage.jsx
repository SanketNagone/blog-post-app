import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/postService';

const CreatePostPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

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
      const payload = {
        title: formData.title,
        content: formData.content,
        tags: formData.tags,
      };
      const res = await createPost(payload);
      navigate(`/posts/${res.post._id}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container page-space">
      <div className="editor-card">
        <h1>Create Post</h1>
        <p>Turn your draft into a new published story.</p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={onSubmit}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={onChange}
            placeholder="Write a clear and engaging title"
          />

          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            name="content"
            rows="8"
            value={formData.content}
            onChange={onChange}
            placeholder="Share your thoughts..."
          />

          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            id="tags"
            name="tags"
            type="text"
            value={formData.tags}
            onChange={onChange}
            placeholder="mern, react, nodejs"
          />

          <button className="btn btn-solid" type="submit" disabled={submitting}>
            {submitting ? 'Publishing...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreatePostPage;
