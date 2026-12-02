import { Link, NavLink } from "react-router";

const navigation = [
  {
    label: "HOME",
    path: "/",
  },
  {
    label: "ARMOR",
    path: "/armor",
  },
  {
    label: "COMPARE",
    path: "/compare",
  },
  {
    label: "NEW MARK",
    path: "/newarmor",
  },
];

export default function AppHeader() {
  return (
    <header className="header px-4 py-3 mb-4 d-flex justify-content-between align-items-center position-relative">
      {/* Logo */}
      <Link to="/">
        <img src="../src/assets/ironmanmask.png" alt="Iron Man Logo" />
      </Link>

      {/* Navigation */}
      <ul className="list-unstyled d-flex mb-0 gap-3 position-absolute start-50 translate-middle-x">
        {navigation.map((item) => (
          <li key={item.label} className="border border-white p-2 rounded-0">
            <NavLink
              className={({ isActive }) =>
                `text-decoration-none ${isActive ? "text-danger fw-bold" : "text-white fw-normal"}`
              }
              to={item.path}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* JARVIS Status */}
      <div className="border border-white px-2 py-1 rounded-0 small text-white">
        <span>●</span> JARVIS // ONLINE
      </div>
    </header>
  );
}
