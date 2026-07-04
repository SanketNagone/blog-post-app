import { useEffect, useState } from 'react';
import Loader from '../components/Loader';
import PostCard from '../components/PostCard';
import { getAllPosts } from '../services/postService';

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await getAllPosts();
      setPosts(res.posts || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) return <Loader text="Loading posts..." />;

  return (
    <section className="container page-space">
      <div className="page-heading">
        <h1>Latest Stories</h1>
        <p>Discover ideas, build discussions, and share your perspective.</p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {!loading && posts.length === 0 && (
        <div className="empty-state">No posts yet. Be the first to write one.</div>
      )}

      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} onPostChanged={fetchPosts} />
        ))}
      </div>
    </section>
  );
};

export default HomePage;
