import { Routes, Route, Link, useParams } from "react-router-dom";

// Home Page
function Home() {
  return <h2>Home Page</h2>;
}

// Users List Page
function Users() {
  return (
    <div>
      <h2>Users Page</h2>

      <ul>
        <li>
          <Link to="/users/1">User 1</Link>
        </li>

        <li>
          <Link to="/users/2">User 2</Link>
        </li>

        <li>
          <Link to="/users/3">User 3</Link>
        </li>
      </ul>
    </div>
  );
}

// Dynamic User Details Page
function UserDetails() {
  const { id } = useParams();

  return (
    <div>
      <h2>User Details Page</h2>
      <h3>User ID: {id}</h3>
    </div>
  );
}

// About Page
function About() {
  return <h2>About Page</h2>;
}

function DynamicRoute() {
  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#222",
          padding: "15px",
          display: "flex",
          gap: "20px",
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/about" style={{ color: "white", textDecoration: "none" }}>
          About
        </Link>

        <Link to="/users" style={{ color: "white", textDecoration: "none" }}>
          Users
        </Link>
      </nav>

      {/* Routes */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/users" element={<Users />} />

          {/* Dynamic Route */}
          <Route path="/users/:id" element={<UserDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default DynamicRoute;
