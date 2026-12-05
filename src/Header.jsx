import { useState } from "react";
import { Link } from "react-router";
import "./Header.css";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <Link to="/" className="logo">TwinFolio</Link>

      <nav className="nav">
        <div
          className="dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button
            type="button"
            className="dropdown-btn"
            onClick={() => setOpen((prev) => !prev)}
          >
            Conflux ▾
          </button>

          {open && (
            <div className="submenu" onClick={() => setOpen(false)}>
              <Link to="/0/0/0">Part 1</Link>
              <Link to="/0/1/0">Part 2</Link>
              <Link to="/0/2/0">Part 3</Link>
            </div>
          )}
        </div>

        <Link to="/1/0/0">Greater Mankind</Link>
      </nav>
    </header>
  );
};

export default Header;