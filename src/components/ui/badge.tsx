import type { RequestStatus } from "../../services/requests";

const map: Record<RequestStatus, string> = {
  Approved: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
  Rejected: "bg-rose-100 text-rose-700 ring-1 ring-rose-200",
  Submitted: "bg-blue-100 text-blue-700 ring-1 ring-blue-200",
  Draft: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
};

export function Badge({ status }: { status: RequestStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${map[status]}`}>
      {status}
    </span>
  );
}
