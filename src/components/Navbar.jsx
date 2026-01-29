

import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark navbar-expand-lg fixed-top custom-nav">
      <div className="container">
        <Link className="navbar-brand fw-bold text-warning" to="/">
          عدسة
        </Link>

        <div className="navbar-nav mx-auto gap-3 nav-pill">
          <Link className="nav-link active" to="/">الرئيسية</Link>
          <Link className="nav-link" to="/blogs">المدونة</Link>
          <span className="nav-link">من نحن</span>
        </div>

        <button className="btn btn-warning rounded-pill px-4">
          ابدأ القراءة
        </button>
      </div>
    </nav>
  );
}
