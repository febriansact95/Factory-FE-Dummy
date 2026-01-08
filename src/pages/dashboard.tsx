import { useMemo } from "react";
import { useTranslator } from "../translator";
import { getUser } from "../services/auth";
import { getRequests } from "../services/requests";
import { Badge } from "../components/ui/badge";

export function DashboardPage() {
  const { t } = useTranslator();
  const user = getUser()!;
  const items = useMemo(() => getRequests(), []);

  const myDeptRequests = items.filter((x) => x.department === user.department);

  return (
    <div className="grid gap-4">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-semibold">{t("dashboard.title")}</h2>
        <p className="mt-1 text-sm text-slate-600">
          {t("dashboard.welcome", {
            name: user.name ?? user.nrp,
            department: user.department,
          })}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">
            {t("dashboard.requestsTitle", { count: myDeptRequests.length })}
          </h3>
          <span className="text-xs text-slate-500">{t("dashboard.scope")}</span>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {myDeptRequests.map((x) => (
            <div key={x.id} className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{x.title}</span>
                  <Badge status={x.status} />
                </div>
                <div className="text-xs text-slate-500">
                  {x.id} • {new Date(x.createdAt).toLocaleString()}
                </div>
              </div>

              <p className="mt-2 text-sm text-slate-700">{x.description}</p>

              <div className="mt-3 text-xs text-slate-600">
                <span className="font-medium text-slate-900">{x.department}</span> •{" "}
                {x.fromTeam} → {x.toTeam}
              </div>
            </div>
          ))}

          {myDeptRequests.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-500">
              {t("dashboard.empty")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
