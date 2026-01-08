export type Department =
  | "R&D"
  | "Production"
  | "Quality Control"
  | "Warehouse"
  | "Marketing";

export const DEPARTMENTS: Record<Department, string[]> = {
  "R&D": [
    "formulation development",
    "product innovation",
    "stability & shelf-life testing",
    "regulatory & compliance support",
    "packaging development",
  ],
  Production: [
    "mixing & compounding",
    "filling & packaging",
    "machine & line operation",
    "production planning",
    "maintanance production",
  ],
  "Quality Control": [
    "Incoming material QC",
    "In process QC",
    "final product testing",
    "QA & Audit",
    "documentation & validation",
  ],
  Warehouse: [
    "raw material procurement",
    "supplier management",
    "warehouse & inventory",
    "logistics internal",
    "demand forecasting",
  ],
  Marketing: [
    "brand & product marketing",
    "digital marketing",
    "sales B2B",
    "market research",
    "Business performance & analytics",
  ],
} as const;

export const DEPARTMENT_LIST = Object.keys(DEPARTMENTS) as Department[];
