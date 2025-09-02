import { useEffect, useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);        // store fetched users
  const [search, setSearch] = useState("");      // store search input
  const [filteredUsers, setFilteredUsers] = useState([]); // store filtered results

  // ✅ Fetch users from API once
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data); // initially show all
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // ✅ Filter users when search changes
  useEffect(() => {
    setFilteredUsers(
      users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, users]);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🔎 Search User List</h1>
      <input
        type="text"
        placeholder="Search user by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <ul style={styles.list}>
        {filteredUsers.map((user) => (
          <li key={user.id} style={styles.listItem}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ✅ Simple inline CSS
const styles = {
  container: {
    fontFamily: "poppins, sans-serif",
    padding: "20px",
    textAlign: "center",
  },
  heading: {
    color: "#007bff",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    width: "250px",
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    background: "lightgreen",
    margin: "8px auto",
    padding: "10px",
    borderRadius: "5px",
    width: "60%",
    color:"black",
    
    textAlign: "left",
  },
};

export default App;
