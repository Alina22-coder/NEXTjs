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
          <Link href="/users" className="menu-link">
            Users
          </Link>
        </li>
        <li className="menu-item">
          <Link href="/posts" className="menu-link">
            Posts
          </Link>
        </li>
        <li className="menu-item">
          <Link href="/comments" className="menu-link">
            Comments
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Menu;
