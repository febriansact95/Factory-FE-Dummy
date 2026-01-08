import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DEPARTMENTS, DEPARTMENT_LIST } from "../../config/org";
import { getUser, logout } from "../../services/auth";
import { Dropdown } from "../ui/dropdown";
import { useTranslator } from "../../translator";

export function Navbar({
  activeTeam,
  onTeamChange,
}: {
  activeTeam: string | null;
  onTeamChange: (team: string) => void;
}) {
  const user = getUser();
  const nav = useNavigate();
  const { t, lang, setLang } = useTranslator();

  if (!user) return null;

  const myTeams = useMemo(() => DEPARTMENTS[user.department] ?? [], [user.department]);
  const selectedTeam = activeTeam ?? myTeams[0] ?? "-";

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="text-lg font-semibold tracking-tight">
            Factory Dashboard
          </Link>

          {/* Semua department tampil; hanya dept user yang clickable */}
          <nav className="hidden items-center gap-2 md:flex">
            {DEPARTMENT_LIST.map((dept) => {
              const isMine = dept === user.department;

              if (isMine) {
                return (
                  <Dropdown
                    key={dept}
                    label={
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                        {dept} • <span className="text-slate-600">{selectedTeam}</span>
                      </span>
                    }
                  >
                    <div className="px-2 pb-1 text-xs font-medium text-slate-500">
                      {t("navbar.teamsIn", { department: dept })}
                    </div>

                    <div className="max-h-72 overflow-auto">
                      {myTeams.map((team) => (
                        <button
                          key={team}
                          className={`w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-50 ${
                            selectedTeam === team ? "bg-slate-50 font-medium" : ""
                          }`}
                          onClick={() => onTeamChange(team)}
                        >
                          {team}
                        </button>
                      ))}
                    </div>

                    <div className="mt-2 border-t pt-2">
                      <Link
                        to="/requests/new"
                        className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-50"
                      >
                        {t("navbar.createRequest")}
                      </Link>
                    </div>
                  </Dropdown>
                );
              }

              return (
                <span
                  key={dept}
                  className="cursor-not-allowed rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-400 ring-1 ring-slate-200"
                  title={t("navbar.otherDeptLocked")}
                >
                  {dept}
                </span>
              );
            })}
          </nav>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-2">
          {/* ✅ BUTTON translator */}
          <button
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50"
            title={t("navbar.language")}
          >
            {lang === "id" ? "EN" : "ID"}
          </button>

          {/* User dropdown */}
          <Dropdown align="right" label={<span className="text-sm">NRP: {user.nrp}</span>}>
            <button
              className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-slate-50"
              onClick={() => {
                logout();
                nav("/login", { replace: true });
              }}
            >
              {t("navbar.logout")}
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
