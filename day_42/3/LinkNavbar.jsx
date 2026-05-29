import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return <h2>Welcome to Home Page</h2>;
}

function About() {
  return <h2>Welcome to About Page</h2>;
}

function Users() {
  return <h2>Welcome to Users Page</h2>;
}

function LinkNavbar() {
  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          padding: "15px",
          backgroundColor: "#222",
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

      {/* Pages */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </div>
    </div>
  );
}

export default LinkNavbar;
