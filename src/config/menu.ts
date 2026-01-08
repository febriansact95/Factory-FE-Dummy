export type MenuItem = {
  key: string;
  labelKey: "requestList" | "createRequest"; // contoh, bisa kamu expand
  path: string;
};

export const MENU: MenuItem[] = [
  { key: "dashboard", labelKey: "requestList", path: "/" },
  { key: "create", labelKey: "createRequest", path: "/create" },
] as const;
