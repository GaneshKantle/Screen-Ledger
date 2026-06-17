import { Link } from "react-router-dom";
import { Card } from "../components/ui/Card";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="max-w-lg text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">404</p>
        <h1 className="mt-3 font-display text-3xl text-slate-950">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          The page you requested does not exist in this ScreenLedger phase. Head back to the
          authenticated workspace or sign in again.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-glow"
            to="/app"
          >
            Go to dashboard
          </Link>
          <Link
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900"
            to="/login"
          >
            Go to login
          </Link>
        </div>
      </Card>
    </div>
  );
}
