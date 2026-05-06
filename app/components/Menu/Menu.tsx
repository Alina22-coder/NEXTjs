import Link from "next/link";
import "./Menu.css";

const Menu = () => {
  return (
    <div className="menu">
      <ul className="menu-list">
        <li className="menu-item">
          <Link href="/" className="menu-link">
            Home
          </Link>
        </li>
        <li className="menu-item">
          <Link href="/cars" className="menu-link">
            Cars
          </Link>
        </li>
        <li className="menu-item">
          <Link href="/create-car" className="menu-link">
            Create new car
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Menu;
