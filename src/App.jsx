import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import EmployeeGrid from "./components/EmployeeGrid";
import { users as usersData } from "./data/users";

export default function App() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch local data using useEffect
  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setUsers(usersData);
      setLoading(false);
    }, 600); // fake delay for realism
  }, []);

  // Search filter
  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q) ||
      u.dept.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* Main container */}
      <div className="app-container">
        {/* Header Section */}
        <header className="app-header">
          <h1>User Directory</h1>

          <div className="controls">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, email, role or dept"
            />
            <button onClick={() => setQuery("")}>Clear</button>
          </div>
        </header>

        {/* Main layout */}
        <main>
          {/* Left = Grid */}
          {loading ? (
            <p className="status">Loading users...</p>
          ) : (
            <EmployeeGrid data={filtered} onSelect={setSelected} />
          )}

          {/* Right = Selected User Details */}
          {selected && (
            <aside className="detail">
              <h2>User Details</h2>
              <p>
                <strong>{selected.name}</strong>
              </p>
              <p>{selected.email}</p>
              <p>
                {selected.role} — {selected.dept}
              </p>

              <button onClick={() => setSelected(null)}>Close</button>
            </aside>
          )}
        </main>

        {/* Footer */}
        <footer className="app-footer">
          FastHR — Corporate User Directory Grid UI
        </footer>
      </div>
    </>
  );
}
