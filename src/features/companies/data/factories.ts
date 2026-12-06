export interface Factory {
  id: string;
  companyId: string;
  name: string;
  location: string;
}

export const factories: Factory[] = [
  { id: "bhiwandi-01", companyId: "vishwakarma-industries", name: "Bhiwandi Unit 01", location: "Bhiwandi, Maharashtra" },
  { id: "bhiwandi-02", companyId: "vishwakarma-industries", name: "Bhiwandi Unit 02", location: "Bhiwandi, Maharashtra" },
  { id: "vasai-woodshop", companyId: "skd-wood-works", name: "Vasai Woodshop", location: "Vasai, Maharashtra" },
  { id: "vasai-furniture", companyId: "vishwakarma-furniture", name: "Vasai Furniture Works", location: "Vasai, Maharashtra" },
  { id: "enterprise-bhiwandi", companyId: "vishwakarma-enterprises", name: "Bhiwandi Enterprise Unit", location: "Bhiwandi, Maharashtra" },
  { id: "silvassa-wood-marble", companyId: "svi-wood-marbles", name: "Silvassa Stone & Wood", location: "Silvassa, Dadra & Nagar Haveli" },
];
