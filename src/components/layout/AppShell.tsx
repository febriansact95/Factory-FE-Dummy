import { Outlet } from "react-router-dom";
import { Navbar } from "./navbar";
import { useMemo, useState } from "react";
import { getUser } from "../../services/auth";
import { DEPARTMENTS } from "../../config/org";

export function AppShell() {
  const user = getUser();

  const defaultTeam = useMemo(() => {
    if (!user) return null;
    return DEPARTMENTS[user.department]?.[0] ?? null;
  }, [user]);

  const [activeTeam, setActiveTeam] = useState<string | null>(defaultTeam);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar activeTeam={activeTeam} onTeamChange={setActiveTeam} />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
