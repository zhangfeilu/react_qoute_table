export interface Supplier {
  name: string;
}

export interface FobPort {
  countryOfOrigin: string;
}

export interface ComponentMaterialCosting {
  materialDescription: string;
  costPerSellingUnit: number;
}

export interface Costing {
  firstCost: number;
  componentMaterialCosting: ComponentMaterialCosting[];
}

export interface ClubCosting {
  retailPrice: number;
}

export interface Quote {
  id: string;
  quoteName: string;
  itemName: string;
  itemDescription: string;
  quoteDate: string;
  committedFlag: boolean;
  supplier: Supplier;
  fobPort: FobPort;
  costing: Costing;
  clubCosting: ClubCosting;
}

export type EditableField =
  | "quoteDate"
  | "committedFlag"
  | "firstCost"
  | "retailPrice";

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse {
  data: Quote[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface EditState {
  editingId: string | null;
  originalData: Quote | null;
  unsavedFields: Partial<Record<EditableField, boolean>>;
}
