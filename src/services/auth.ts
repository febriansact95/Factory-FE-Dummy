import type { Department } from "../config/org";
import { USERS } from "../config/user";

export type User = {
  nrp: string;
  name?: string;
  department: Department;
};

const KEY = "fd_user";

export function getUser(): User | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(KEY);
}

export function loginWithNrp(nrp: string, password: string): boolean {
  const record = USERS.find(
    (u) => u.nrp === nrp.trim() && u.password === password
  );
  if (!record) return false;

  const user: User = {
    nrp: record.nrp,
    name: record.name,
    department: record.department,
  };
  localStorage.setItem(KEY, JSON.stringify(user));
  return true;
}
