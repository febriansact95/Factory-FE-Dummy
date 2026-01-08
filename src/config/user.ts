import type { Department } from "./org";

export type UserRecord = {
  nrp: string;
  password: string; // random from admin
  department: Department;
  name?: string;
};

export const USERS: UserRecord[] = [
  { nrp: "123456", password: "a9F2kL1z", department: "Production", name: "Dimas" },
  { nrp: "234567", password: "Qp7xT3mN", department: "Marketing", name: "Rani" },
  { nrp: "345678", password: "Z1v8Hs4P", department: "Quality Control", name: "Budi" },
];
