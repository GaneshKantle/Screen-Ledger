import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Card } from "../ui/Card";

interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  alternateLabel: string;
  alternateHref: string;
  alternateText: string;
  children: ReactNode;
}

export function AuthLayout({
  eyebrow,
  title,
  description,
  alternateLabel,
  alternateHref,
  alternateText,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden rounded-[36px] border border-slate-200/70 bg-slate-950 p-10 text-white shadow-glow lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.32),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(45,212,191,0.28),transparent_34%)]" />
          <div className="relative space-y-6">
            <Link className="inline-flex items-center gap-3 text-sm font-semibold text-white/90" to="/">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 font-display text-lg">
                SL
              </span>
              ScreenLedger
            </Link>
            <div className="max-w-xl space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-amber-300">{eyebrow}</p>
              <h1 className="font-display text-4xl leading-tight text-white xl:text-5xl">
                Secure every account touchpoint before inventory gets complex.
              </h1>
              <p className="max-w-lg text-base leading-7 text-slate-200">
                Phase 1 establishes the authentication layer, profile management, and API
                reliability you need before operational modules start stacking up.
              </p>
            </div>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-3">
            {[
              { label: "JWT Auth", value: "Stateless sessions" },
              { label: "Profile Core", value: "Editable identity data" },
              { label: "Swagger", value: "Live API contract" },
            ].map((item) => (
              <div
                className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"
                key={item.label}
              >
                <p className="text-xs uppercase tracking-[0.22em] text-white/60">{item.label}</p>
                <p className="mt-3 font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <main className="flex items-center justify-center">
          <Card className="w-full max-w-xl p-8 sm:p-10">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">
                {eyebrow}
              </p>
              <h2 className="font-display text-3xl text-slate-950">{title}</h2>
              <p className="text-base leading-7 text-slate-600">{description}</p>
            </div>

            <div className="mt-8">{children}</div>

            <p className="mt-8 text-sm text-slate-600">
              {alternateText}{" "}
              <Link
                className="font-semibold text-slate-950 underline decoration-amber-400 underline-offset-4"
                to={alternateHref}
              >
                {alternateLabel}
              </Link>
            </p>
          </Card>
        </main>
      </div>
    </div>
  );
}

