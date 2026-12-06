export type CompanyId =
  | "vishwakarma-industries"
  | "skd-wood-works"
  | "vishwakarma-furniture"
  | "vishwakarma-enterprises"
  | "svi-wood-marbles";

export interface Company {
  id: CompanyId;
  name: string;
  shortName: string;
  accent: string;
}

export type CompanyFilter = CompanyId | "all";
