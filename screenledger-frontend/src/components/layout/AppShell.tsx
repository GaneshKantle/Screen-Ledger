import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../features/auth/auth-context";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

const navItems = [
  { to: "/app", label: "Overview", end: true },
  { to: "/app/devices", label: "Devices", end: false },
  { to: "/app/screen-time", label: "Screen Time", end: false },
  { to: "/app/profile", label: "Profile", end: false },
];

export function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <Card className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
                ScreenLedger
              </p>
              <h1 className="mt-2 font-display text-3xl text-slate-950">
                Authenticated workspace foundation
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Keep account identity, session security, device inventory, screen time tracking,
                and profile management clean before ledger operations expand.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Signed in as</p>
              <p className="mt-2 font-semibold text-slate-950">{user?.fullName ?? "User"}</p>
              <p className="text-sm text-slate-600">{user?.email}</p>
            </div>
          </Card>

          <Card className="flex items-center justify-between gap-4 lg:flex-col lg:items-stretch">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Session role</p>
              <p className="mt-2 text-lg font-semibold text-slate-950">{user?.role ?? "USER"}</p>
            </div>
            <Button className="w-full" variant="secondary" onClick={() => void logout()}>
              Logout
            </Button>
          </Card>
        </header>

        <nav className="flex flex-wrap gap-3">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  isActive
                    ? "bg-slate-950 text-white shadow-glow"
                    : "bg-white/80 text-slate-700 hover:bg-white hover:text-slate-950",
                )
              }
              end={item.end}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Outlet />
      </div>
    </div>
  );
}
