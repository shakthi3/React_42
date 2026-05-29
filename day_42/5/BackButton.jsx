import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";

// Home Page
function Home() {
  return (
    <div>
      <h1>Home Page</h1>
    </div>
  );
}

// About Page
function About() {
  return (
    <div>
      <h1>About Page</h1>
    </div>
  );
}

// Users Page
function Users() {
  const users = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Divya" },
    { id: 3, name: "Kavin" },
  ];

  return (
    <div>
      <h1>Users List</h1>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            marginBottom: "10px",
          }}
        >
          <Link to={`/users/${user.id}`}>{user.name}</Link>
        </div>
      ))}
    </div>
  );
}

// User Details Page
function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/users");
  };

  return (
    <div>
      <h1>User Details</h1>

      <h2>User ID: {id}</h2>

      <button onClick={goBack}>Back to Users</button>
    </div>
  );
}

function BackButton() {
  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "black",
          padding: "15px",
          display: "flex",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          About
        </Link>

        <Link
          to="/users"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Users
        </Link>
      </nav>

      {/* Routes */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/users" element={<Users />} />

          <Route path="/users/:id" element={<UserDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default BackButton;
