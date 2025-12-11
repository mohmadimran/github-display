import { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      setUser(null);
      return;
    }

    setError("");

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);

      if (res.status === 404) {
        setUser(null);
        setError("User not found.");
        return;
      }

      const data = await res.json();
      setUser(data);
      setError("");
    } catch (err) {
      setError("Something went wrong.");
      setUser(null);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUser();
  };

  return (
    <div style={{ textAlign: "center", maxWidth: 500, margin: "40px auto" }}>
      <h1>GitHub User Finder</h1>
      <p>Search a GitHub username to see profile details.</p>

      <form onSubmit={handleSearch}>
        <input
          name="username"
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              fetchUser();
            }
          }}
          style={{ padding: "8px", width: "70%", marginRight: "8px" }}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p style={{ color: "red", marginTop: 12 }}>{error}</p>}

      {!user && !error && (
        <p style={{ marginTop: 20 }}>No user loaded.</p>
      )}

      {user && (
        <div
          style={{
            marginTop: 20,
            padding: 20,
            border: "1px solid #ddd",
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          <img
            src={user.avatar_url}
            alt={user.login}
            width="120"
            style={{ borderRadius: "50%" }}
          />
          <h2>{user.name}</h2>
          <p>@{user.login}</p>
          {user.location && <p>{user.location}</p>}
        </div>
      )}
    </div>
  );
};

export default App;
