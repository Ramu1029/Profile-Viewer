import { Mail, Phone, Globe, Building, Edit, Trash, Heart } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./UserCard.css";

function UserCard(props) {
  const { user, onEdit, background, onDelete, toggleLike } = props;
  const username = user.username ?? "";
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
    username
  )}`;

  return (
    <div className="profile-card shadow" style={{ background }}>
      <div className="profile-details-section">
        <div className="profile-content">
          <div className="profilePic-name-responsive-section">
            <div className="avatar-glow-container">
              <img
                src={avatarUrl}
                alt={`${user.name}'s avatar`}
                className="avatar-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user.name || username
                  )}&background=6366f1&color=fff&size=128`;
                }}
              />
            </div>

            <div className="name-area">
              <button type="button" className="like-btn" onClick={() => toggleLike(user.id)}>
                <Heart
                  className="like"
                  size={21}
                  color={user.liked ? "red" : "black"}
                  fill={user.liked ? "red" : "none"}
                />
              </button>
              <h5 className="user-name" title={user.name}>
                {user.name}
              </h5>
              <p className="user-username" title={`@${username}`}>
                @{username}
              </p>
            </div>
          </div>

          <ul className="list-container mt-2">
            <li className="mb-2 info-item">
              <Mail size={18} className="text-primary icon" />
              <span className="info-text" title={user.email}>
                {user.email}
              </span>
            </li>

            <li className="mb-2 info-item">
              <Phone size={18} className="text-primary icon" />
              <span className="info-text" title={user.phone}>
                {user.phone}
              </span>
            </li>

            <li className="mb-2 info-item">
              <Globe size={18} className="text-primary icon" />
              <span className="info-text" title={user.website}>
                {user.website}
              </span>
            </li>

            <li className="mb-2 info-item">
              <Building size={18} className="text-primary icon" />
              <span className="info-text" title={user.company}>
                {user.company}
              </span>
            </li>
          </ul>
        </div>

        <div className="card-buttons">
          <button
            className="btn btn-primary card-btn"
            onClick={() => onEdit && onEdit(user)}
          >
            <Edit size={16} />
            <span className="btn-label">Edit Profile</span>
          </button>
          <button
            className="btn btn-danger card-btn"
            onClick={() => onDelete(user.id)}
          >
            <Trash size={16} />
            <span className="btn-label">Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
