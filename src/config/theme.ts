export const theme = {
  colors: {
    primary: "bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white",
    surface: "bg-white ring-1 ring-slate-200 shadow-sm",
    input:
      "border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-slate-200",
    mutedText: "text-slate-500",
  },
  badge: {
    Approved: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200",
    Rejected: "bg-rose-100 text-rose-700 ring-1 ring-rose-200",
    Submitted: "bg-blue-100 text-blue-700 ring-1 ring-blue-200",
    Draft: "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
  },
} as const;
