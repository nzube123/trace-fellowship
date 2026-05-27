type FarmerCardProps = {
    id?: number | string;
    name: string;
    lat: number;
    lng: number;
    status: "VERIFIED" | "PENDING" | "FLAGGED";
    updatedAt: string;
};

const statusStyles: Record<"VERIFIED" | "PENDING" | "FLAGGED", string> = {
    VERIFIED: "bg-emerald-100 text-emerald-800",
    PENDING: "bg-amber-100 text-amber-800",
    FLAGGED: "bg-rose-100 text-rose-800",
};

export default function FarmerCard({ id, name, lat, lng, status, updatedAt }: FarmerCardProps) {
    const lastUpdate = new Date(updatedAt);
    const formatted = lastUpdate.toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

    return (
        <div key={id} className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
                <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                    <span className="font-medium">GPS:</span>
                    <span>{lat.toFixed(4)}, {lng.toFixed(4)}</span>
                </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${statusStyles[status]}`}>
                    {status}
                </span>
                <div className="text-right text-xs text-slate-500">{formatted}</div>
            </div>
        </div>
    );
}