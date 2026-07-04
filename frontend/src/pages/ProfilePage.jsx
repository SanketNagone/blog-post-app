import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <section className="container page-space">
      <article className="profile-card">
        <h1>Profile</h1>

        <div className="profile-grid">
          <div>
            <span className="label">Name</span>
            <p>{user?.name}</p>
          </div>

          <div>
            <span className="label">Email</span>
            <p>{user?.email}</p>
          </div>

          <div>
            <span className="label">Role</span>
            <p>{user?.role}</p>
          </div>

          <div>
            <span className="label">Joined</span>
            <p>{new Date(user?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </article>
    </section>
  );
};

export default ProfilePage;
