import React, { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import SearchBar from "./components/SearchBar";
import ProfileEditModal from "./components/ProfileEditModal";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import NotFound from "./components/NotFound";
import Loader from "./components/Loader";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const gradients = [
    "linear-gradient(to bottom, #bd853fff, #ffffff)",
    "linear-gradient(to bottom, #cb633d, #ffffff)",
    "linear-gradient(to bottom, #76b5c5, #ffffff)",
    "linear-gradient(to bottom, #5f5a5aff, #ffffff)",
    "linear-gradient(to bottom, #84527dff, #ffffff)",
    "linear-gradient(to bottom, #939325ff, #ffffff)",
    "linear-gradient(to bottom, #9b7166, #ffffff)",
    "linear-gradient(to bottom, #0d7e80, #ffffff)",
    "linear-gradient(to bottom, #a08252, #ffffff)",
    "linear-gradient(to bottom, #477047, #ffffff)",
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await response.json();
        const formattedUsers = data.map((user) => ({
          id: user.id,
          name: user.name,
          username: user.username,
          email: user.email,
          phone: user.phone,
          website: user.website,
          company: user.company.name,
          liked: false,
        }));
        setUsers(formattedUsers);
        setFilteredUsers(formattedUsers);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching users:", error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (!searchTerm) {
      setFilteredUsers(users);
      setSearchLoading(false);
      return;
    }

    setSearchLoading(true);

    const delay = setTimeout(() => {
      const results = users.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(results);
      setSearchLoading(false);
    }, 500);

    return () => clearTimeout(delay);
  }, [searchTerm, users]);

  const handleLike = (userId) => {
    setFilteredUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id === userId) {
          return {
            ...user,
            liked: !user.liked,
          };
        }
        return user;
      })
    );
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id === userId) {
          return {
            ...user,
            liked: !user.liked,
          };
        }
        return user;
      })
    );
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (userId) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
    setFilteredUsers((prevUsers) =>
      prevUsers.filter((user) => user.id !== userId)
    );
  };

  const handleSaveUser = (updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setFilteredUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  return (
    <div className="container my-4">
      <div className="responsive-search-bar-section">
        <h1 className="mb-4 text-primary">User Profiles</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      {loading ? (
        <Loader />
      ) : searchLoading ? (
        <Loader />
      ) : (
        <div className="profile-list-container">
          {filteredUsers.length !== 0 ? (
            filteredUsers.map((user, index) => (
              <UserCard
                key={user.id}
                user={user}
                background={gradients[index % gradients.length]}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
                toggleLike={handleLike}
              />
            ))
          ) : (
            <NotFound />
          )}
        </div>
      )}

      <ProfileEditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={selectedUser}
        onSave={handleSaveUser}
      />
    </div>
  );
}

export default App;
