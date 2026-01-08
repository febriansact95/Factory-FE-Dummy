import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginWithNrp } from "../services/auth";

export function LoginPage() {
  const nav = useNavigate();
  const [nrp, setNrp] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    const ok = loginWithNrp(nrp, password);
    if (!ok) {
      setErr("NRP atau password salah. Password ditentukan admin (minta reset jika lupa).");
      return;
    }
    nav("/dashboard", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-md px-4 py-12">
        <h1 className="text-2xl font-semibold">Login</h1>

        <form
          onSubmit={onSubmit}
          className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
        >
          <label className="grid gap-1 text-sm">
            <span className="text-slate-600">NRP</span>
            <input
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 outline-none focus:ring-2 focus:ring-slate-200"
              value={nrp}
              onChange={(e) => setNrp(e.target.value)}
              placeholder="Contoh: 123456"
              inputMode="numeric"
              autoComplete="username"
            />
          </label>

          <label className="mt-3 grid gap-1 text-sm">
            <span className="text-slate-600">Password</span>
            <input
              type="password"
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 outline-none focus:ring-2 focus:ring-slate-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password dari admin"
              autoComplete="current-password"
            />
          </label>

          {err && (
            <div className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 ring-1 ring-rose-100">
              {err}
            </div>
          )}

          <button className="mt-4 h-10 w-full rounded-xl bg-slate-900 text-sm font-medium text-white hover:bg-slate-800 active:bg-slate-950">
            Sign in
          </button>

          <p className="mt-3 text-xs text-slate-500">
            Password random ditentukan admin. Jika lupa, minta reset.
          </p>
        </form>
      </div>
    </div>
  );
}
