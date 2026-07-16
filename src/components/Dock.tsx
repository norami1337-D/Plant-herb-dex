import { NavLink } from "react-router-dom";
import { BookIcon, CalendarIcon, CauldronIcon, MoonIcon, SunIcon } from "./Icons";

const ITEMS = [
  { to: "/", label: "Today", icon: SunIcon },
  { to: "/plan", label: "Plan", icon: CalendarIcon },
  { to: "/focus", label: "Focus", icon: CauldronIcon },
  { to: "/habits", label: "Rituals", icon: MoonIcon },
  { to: "/grimoire", label: "Grimoire", icon: BookIcon }
];

export function Dock() {
  return (
    <nav className="dock" aria-label="Main navigation">
      {ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          className={({ isActive }) => `dock-item${isActive ? " active" : ""}`}
        >
          <Icon />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
