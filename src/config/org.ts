export type Department =
  | "R&D"
  | "Production"
  | "Quality Control"
  | "Warehouse"
  | "Marketing";

export const DEPARTMENTS: Record<Department, string[]> = {
  "R&D": [
    "Formulation Development",
    "Product Innovation",
    "Stability & Shelf-Life Testing",
    "Regulatory & Compliance Support",
    "Packaging Development",
  ],
  Production: [
    "Mixing & Compounding",
    "Filling & Packaging",
    "Machine & Line Operation",
    "Production Planning",
    "Maintenance Production",
  ],
  "Quality Control": [
    "Incoming material QC",
    "In process QC",
    "Final product testing",
    "QA & Audit",
    "Documentation & Validation",
  ],
  Warehouse: [
    "Raw material procurement",
    "Supplier management",
    "Warehouse & inventory",
    "Logistics internal",
    "Demand forecasting",
  ],
  Marketing: [
    "Brand & Product Marketing",
    "Digital Marketing",
    "Sales B2B",
    "Market Research",
    "Business Performance & Analytics",
  ],
} as const;

export const DEPARTMENT_LIST = Object.keys(DEPARTMENTS) as Department[];
