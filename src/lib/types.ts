export type UnitType = "gram" | "ml" | "pcs";

export type ProductCategory =
  | "Kue Basah"
  | "Kue Kering"
  | "Gorengan"
  | "Bakery"
  | "Minuman & Kemasan";

export type AccountPlan = "gratis" | "pro";

export type OrderType = "satuan" | "paket";

export type OrderStatus = "Belum Dibuat" | "Diproses" | "Selesai";

export interface Ingredient {
  id: string;
  name: string;
  buyPrice: number; // Rp
  buyQuantity: number; // e.g., 1000
  unit: UnitType;
}

export interface RecipeItem {
  ingredientId: string;
  amount: number; // in the same unit as the ingredient
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  yieldCount: number; // hasil jadi per resep, e.g. 10 pcs or 4 toples
  yieldUnit: string; // "pcs" | "toples" | "loyang" | "gelas" | "dus"
  overheadPerUnit: number; // biaya gas, listrik, kemasan per pcs/toples (Rp)
  sellingPrice: number; // harga jual per pcs/toples (Rp)
  isInCatalog: boolean;
  recipes: RecipeItem[];
}

export interface OrderItem {
  productId: string;
  qty: number; // qty per paket (jika paket) atau qty total (jika satuan)
}

export interface Order {
  id: string;
  customerName: string;
  pickupDate: string; // YYYY-MM-DD
  notes?: string;
  orderType: OrderType;
  packageCount: number; // 1 jika satuan, misal 100 jika paket snack box
  packageName?: string; // misal "Snack Box Pengajian"
  items: OrderItem[];
  customTotalPrice?: number; // jika pemilik mengedit harga jual/diskon
  status: OrderStatus;
  createdAt: string;
}

export interface DapurState {
  plan: AccountPlan | null;
  storeName: string;
  ingredients: Ingredient[];
  products: Product[];
  orders: Order[];
}
