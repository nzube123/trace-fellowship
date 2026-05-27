"use client";

import { useEffect, useState } from "react";
import { fetchFarmers } from "../lib/fetchFarmers";
import FarmerCard from "./farmer-card";
import Skeleton from "./skeleton";

type Farmer = {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: "VERIFIED" | "PENDING" | "FLAGGED";
  updatedAt: string;
};

type FarmersGridProps = {
  selectedFilter: "ALL" | "VERIFIED" | "PENDING" | "FLAGGED";
};

export default function FarmersGrid({ selectedFilter }: FarmersGridProps) {
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryId, setRetryId] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadFarmers() {
      if (!active) return;
      setLoading(true);
      setError(null);

      try {
        const data = await fetchFarmers();
        if (!active) return;
        setFarmers(data);
      } catch (err) {
        if (!active) return;
        setError((err as Error).message || "Failed to load farmers.");
      } finally {
        if (!active) return;
        setLoading(false);
      }
    }

    loadFarmers();

    return () => {
      active = false;
    };
  }, [retryId]);

  if (loading) {
    return <Skeleton count={4} />;
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-slate-900">
        <p className="text-sm font-semibold text-rose-800">Error loading farmers</p>
        <p className="mt-2 text-sm text-slate-700">{error}</p>
        <button
          type="button"
          onClick={() => setRetryId((id) => id + 1)}
          className="mt-4 inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Retry
        </button>
      </div>
    );
  }

  const filteredFarmers = selectedFilter === "ALL" ? farmers : farmers.filter((farmer) => farmer.status === selectedFilter);
  const totalCount = farmers.length;
  const pendingCount = farmers.filter((farmer) => farmer.status === "PENDING").length;
  const flaggedCount = farmers.filter((farmer) => farmer.status === "FLAGGED").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center shadow-sm">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Total farmers</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{totalCount}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center shadow-sm">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Pending</p>
          <p className="mt-3 text-3xl font-semibold text-amber-900">{pendingCount}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center shadow-sm">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Flagged</p>
          <p className="mt-3 text-3xl font-semibold text-rose-900">{flaggedCount}</p>
        </div>
      </div>


        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          List of Farmers
        </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFarmers.map((farmer) => (
          <FarmerCard key={farmer.id} {...farmer} />
        ))}
      </div>
    </div>
  );
}
