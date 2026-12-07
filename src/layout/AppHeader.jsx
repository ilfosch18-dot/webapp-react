import { useAuth0 } from "@auth0/auth0-react";
import { Link, NavLink } from "react-router";
import "../styles/jarvisOnline.css";

const navigation = [
  {
    label: "HOME",
    path: "/",
    auth: false,
  },
  {
    label: "ARMOR",
    path: "/armor",
    auth: false,
  },
  {
    label: "COMPARE",
    path: "/compare",
    auth: false,
  },
  {
    label: "NEW MARK",
    path: "/newarmor",
    auth: true,
  },
];

export default function AppHeader() {
  const { isAuthenticated, logout } = useAuth0();
  return (
    <header className="header px-4 py-3 mb-4 d-flex justify-content-between align-items-center position-relative">
      {/* Logo */}
      <Link to="/">
        <img src="../src/assets/ironmanmask.png" alt="Iron Man Logo" />
      </Link>

      {/* Navigation */}
      <ul className="list-unstyled d-flex align-items-center mb-0 gap-3 position-absolute start-50 translate-middle-x">
        {navigation.map(
          (item) =>
            (!item.auth || isAuthenticated) && (
              <li
                key={item.label}
                className="border border-white p-2 rounded-0"
              >
                <NavLink
                  className={({ isActive }) =>
                    `text-decoration-none ${isActive ? "text-danger fw-bold" : "text-white fw-normal"}`
                  }
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              </li>
            ),
        )}
      </ul>

      {/* JARVIS Status / Logout */}
      {isAuthenticated ? (
        <button
          className="border border-white px-2 py-1 rounded-0 small text-white bg-transparent jarvis-online"
          onClick={logout}
        >
          <span>●</span> JARVIS // ONLINE
        </button>
      ) : (
        <div className="border border-white px-2 py-1 rounded-0 small text-white">
          <span>●</span> JARVIS // OFFLINE
        </div>
      )}
    </header>
  );
}
