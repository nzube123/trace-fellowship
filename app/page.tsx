// import { ComplianceStatusDashboard } from "./_components/compliance-status-dashboard";
import Dashboard from "./_components/dashboard";
import { Header } from "./_components/header";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 p-8 font-sans text-slate-900">
      <div className="mx-auto w-full max-w-8xl space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">
          <Header />
        </div>

        <main className="grid gap-6 lg:grid-cols-[0.9fr_2.5fr]">
          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-6 text-sm uppercase tracking-[0.2em] text-slate-500">
              Navigation
            </div>
            <nav className="space-y-4">
              <a className="block rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100" href="#overview">
                Overview
              </a>
              <a className="block rounded-2xl bg-transparent px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" href="#farmers">
                Farmers
              </a>
              <a className="block rounded-2xl bg-transparent px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" href="#alerts">
                Alerts
              </a>
              <a className="block rounded-2xl bg-transparent px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900" href="#reports">
                Reports
              </a>
            </nav>
          </aside>
          <Dashboard />
        </main>
      </div>
    </div>
  );
}
