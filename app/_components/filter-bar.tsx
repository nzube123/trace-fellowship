type FilterBarProps = {
  selectedFilter: "ALL" | "VERIFIED" | "PENDING" | "FLAGGED";
  onSelectFilter: (filter: "ALL" | "VERIFIED" | "PENDING" | "FLAGGED") => void;
};

const ComplianceStatusOrder: Array<"VERIFIED" | "PENDING" | "FLAGGED"> = ["VERIFIED", "PENDING", "FLAGGED"];

export default function FilterBar({ selectedFilter, onSelectFilter }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelectFilter("ALL")}
        className={`rounded-full border px-4 py-2 text-sm transition ${
          selectedFilter === "ALL"
            ? "border-slate-900 bg-slate-900 text-white"
            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
        }`}
      >
        All
      </button>
      {ComplianceStatusOrder.map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => onSelectFilter(status)}
          className={`rounded-full border px-4 py-2 text-sm transition ${
            selectedFilter === status
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  );
}
