import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEPARTMENTS } from "../config/org";
import { getUser } from "../services/auth";
import { useTranslator } from "../translator";

export function RequestNewPage() {
  const { t } = useTranslator();
  const user = getUser()!;
  const nav = useNavigate();

  const teams = useMemo(() => DEPARTMENTS[user.department], [user.department]);

  const [fromTeam, setFromTeam] = useState(teams[0]);
  const [toTeam, setToTeam] = useState(teams[1] ?? teams[0]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function submit() {
    if (!title.trim() || !description.trim()) return;
    if (fromTeam === toTeam) return alert(t("requestForm.sameTeamError"));

    // TODO: call API create request
    alert(`Request created!\nDept: ${user.department}\n${fromTeam} -> ${toTeam}`);
    nav("/dashboard");
  }

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-lg font-semibold">{t("requestForm.title")}</h2>
      <p className="mt-1 text-sm text-slate-500">
        {t("requestForm.subtitle")}
      </p>

      <div className="mt-4 grid gap-3">
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1 text-sm">
            <span className="text-slate-600">{t("requestForm.fromTeam")}</span>
            <select
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 outline-none focus:ring-2 focus:ring-slate-200"
              value={fromTeam}
              onChange={(e) => setFromTeam(e.target.value)}
            >
              {teams.map((team) => (
                <option key={team} value={team}>
                  {team}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1 text-sm">
            <span className="text-slate-600">{t("requestForm.toTeam")}</span>
            <select
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 outline-none focus:ring-2 focus:ring-slate-200"
              value={toTeam}
              onChange={(e) => setToTeam(e.target.value)}
            >
              {teams.map((team) => (
                <option key={team} value={team}>
                  {team}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="grid gap-1 text-sm">
          <span className="text-slate-600">{t("requestForm.reqTitle")}</span>
          <input
            className="h-10 rounded-xl border border-slate-200 bg-white px-3 outline-none focus:ring-2 focus:ring-slate-200"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="grid gap-1 text-sm">
          <span className="text-slate-600">{t("requestForm.description")}</span>
          <textarea
            className="min-h-24 rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-slate-200"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className="mt-1 flex gap-2">
          <button
            className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm hover:bg-slate-50"
            onClick={() => nav(-1)}
          >
            {t("requestForm.cancel")}
          </button>
          <button
            className="h-10 rounded-xl bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 active:bg-slate-950"
            onClick={submit}
          >
            {t("requestForm.submit")}
          </button>
        </div>
      </div>
    </div>
  );
}
