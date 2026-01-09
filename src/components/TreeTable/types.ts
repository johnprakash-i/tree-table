

export interface TreeItem {
  id: string;
  name: string;
  quantity?: number;
  rate?: number;
  children?: TreeItem[];
  level: number;
  type: 'category' | 'subcategory1' | 'subcategory2' | 'item';
}

export interface FlatItem {
  category: string;
  subCategory1: string;
  subCategory2: string;
  itemCode: string;
  description: string;
  quantity: number;
  rate: number;
}