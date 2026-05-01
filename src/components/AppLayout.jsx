import { Outlet } from "react-router-dom";
import { BottomNav } from "./BottomNav.jsx";

export function AppLayout() {
  return (
    <div className="app-shell">
      <main className="phone-frame">
        <Outlet />
        <BottomNav />
      </main>
    </div>
  );
}
