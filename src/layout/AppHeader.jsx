import { Link, NavLink } from "react-router";

const navigation = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Armor",
    path: "/armor",
  },
  {
    label: "Compare",
    path: "/compare",
  },
  {
    label: "New Armor",
    path: "/newarmor",
  },
];

export default function AppHeader() {
  return (
    <header className="bg-warning px-4 py-3 mb-4 d-flex justify-content-between align-items-center">
      {/* Logo */}
      <Link to="/">
        <img src="../src/assets/ironmanmask.png" alt="Iron Man Logo" />
      </Link>

      {/* Navigation */}
      <ul className="list-unstyled d-flex mb-0 gap-3">
        {navigation.map(item => (
          <li key={item.label}>
            <NavLink className={({isActive}) => `text-decoration-none ${isActive ? 'text-danger fw-bold' : 'text-dark fw-normal'}` } to={item.path}>{item.label} </NavLink>
          </li>
        ))}
      </ul>
    </header>
  );
}