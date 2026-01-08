import type { Department } from "../config/org";

export type RequestStatus = "Draft" | "Submitted" | "Approved" | "Rejected";

export type RequestItem = {
  id: string;
  department: Department;
  fromTeam: string;
  toTeam: string;
  title: string;
  description: string;
  status: RequestStatus;
  createdAt: string;
};

const KEY = "fd_requests";

function seed(): RequestItem[] {
  const now = new Date().toISOString();
  return [
    {
      id: "REQ-1001",
      department: "Production",
      fromTeam: "mixing & compounding",
      toTeam: "production planning",
      title: "Update batch schedule",
      description: "Need latest mixing completion time to adjust plan.",
      status: "Approved",
      createdAt: now,
    },
    {
      id: "REQ-1002",
      department: "Production",
      fromTeam: "filling & packaging",
      toTeam: "machine & line operation",
      title: "Line downtime report",
      description: "Request latest downtime reason summary for line A.",
      status: "Rejected",
      createdAt: now,
    },
    {
      id: "REQ-2001",
      department: "Warehouse",
      fromTeam: "warehouse & inventory",
      toTeam: "logistics internal",
      title: "Outbound picklist confirmation",
      description: "Confirm outbound quantities for shipment #A-128.",
      status: "Submitted",
      createdAt: now,
    },
  ];
}

export function getRequests(): RequestItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const s = seed();
      localStorage.setItem(KEY, JSON.stringify(s));
      return s;
    }
    return JSON.parse(raw) as RequestItem[];
  } catch {
    return [];
  }
}

export function saveRequests(items: RequestItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}
