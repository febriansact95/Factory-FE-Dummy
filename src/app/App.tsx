import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RequireAuth } from "../components/auth/requireAuth";
import { AppShell } from "../components/layout/AppShell";
import { LoginPage } from "../pages/login";
import { DashboardPage } from "../pages/dashboard";
import { RequestNewPage } from "../pages/RequestNew";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Protected area */}
        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/requests/new" element={<RequestNewPage />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
