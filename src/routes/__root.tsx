import { Outlet, createRootRoute, Link } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Header } from "@/components/Header";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl" style={{ color: "var(--accent)" }}>404</h1>
        <p className="mt-4 text-base" style={{ color: "var(--ink-muted)" }}>
          Tsy hita ity pejy ity.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full px-6 py-3 text-[12px] uppercase tracking-[0.18em] transition-all hover:opacity-80"
          style={{
            background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
            color: "#fff",
            boxShadow: "0 0 16px var(--accent-glow)",
          }}
        >
          Miverina
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  notFoundComponent: NotFoundComponent,
  component: () => (
    <>
      <Header />
      <Outlet />
      <Toaster
        richColors
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            backgroundColor: "var(--surface-2)",
            border: "1px solid var(--line)",
            color: "var(--ink)",
          },
        }}
      />
    </>
  ),
});
