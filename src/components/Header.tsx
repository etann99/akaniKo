import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { t } from "@/lib/i18n";

const NAV = [
  { to: "/", label: t.nav_listings },
  { to: "/maminavina", label: t.nav_estimate },
  { to: "/mpiandraikitra", label: t.nav_agencies },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "color-mix(in oklab, var(--bg) 85%, transparent)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 sm:flex">
          {NAV.map(({ to, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className="mono-label transition-colors"
                style={{
                  color: active ? "var(--accent)" : "var(--ink-muted)",
                  borderBottom: active ? "1px solid var(--accent)" : "none",
                  paddingBottom: active ? "1px" : "2px",
                }}
              >
                {label}
              </Link>
            );
          })}

          <Link
            to="/habaka-arakasa"
            className="mono-label rounded-full px-4 py-2 transition-all hover:opacity-80"
            style={{
              background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
              color: "#fff",
              boxShadow: "0 0 16px var(--accent-glow)",
            }}
          >
            {t.nav_pro}
          </Link>
        </nav>
      </div>
    </header>
  );
}
