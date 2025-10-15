import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = () => {
    setLoading(true);
    fetch("https://randomuser.me/api/")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.results[0]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src={user.picture.large}
          alt={user.name.first}
          className="profile-image"
        />
        <h1 className="profile-name">
          {user.name.first} {user.name.last}
        </h1>
        <p className="profile-email">{user.email}</p>
        <p className="profile-location">
          {user.location.city}, {user.location.country}
        </p>

        <div className="profile-extra">
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Username:</strong> {user.login.username}</p>
          <p><strong>Age:</strong> {user.dob.age}</p>
        </div>
      </div>
      <p className="footer">© {new Date().getFullYear()} User Profile Page</p>
    </div>
  );
}
