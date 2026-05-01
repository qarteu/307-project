import { createElement } from "react";
import { Bookmark, Home, Search, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/recipes", icon: Home },
  { label: "Search", to: "/groups", icon: Search },
  { label: "Saved", to: "/favorites", icon: Bookmark },
  { label: "Profile", to: "/profile", icon: UserRound },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {navItems.map(({ label, to, icon: Icon }) => (
        <NavLink key={label} to={to} className="bottom-nav__link" aria-label={label}>
          {createElement(Icon, { size: 22, strokeWidth: 2 })}
        </NavLink>
      ))}
    </nav>
  );
}
