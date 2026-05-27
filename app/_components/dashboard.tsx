"use client";

import { useState } from "react";
import FilterBar from "./filter-bar";
import FarmersGrid from "./farmers";
import { OnlineStatus } from "./online-status";

export default function Dashboard() {
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | "VERIFIED" | "PENDING" | "FLAGGED">("ALL");

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
        <OnlineStatus />
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Compliance status</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">Farmer batch monitoring</h2>
        </div>

        <div>
          <FilterBar selectedFilter={selectedFilter} onSelectFilter={(f) => setSelectedFilter(f)} />
        </div>
      </div>

      <FarmersGrid selectedFilter={selectedFilter} />
      <div>
        {/* <ComplianceStatusDashboard /> */}
      </div>
    </div>
  );
}
