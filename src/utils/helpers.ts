

import type { FlatItem, TreeItem } from "../components/TreeTable/types";


export const transformToTree = (flatData: FlatItem[]): TreeItem[] => {
  const tree: TreeItem[] = [];
  const categoryMap = new Map<string, TreeItem>();
  const subCategory1Map = new Map<string, TreeItem>();
  const subCategory2Map = new Map<string, TreeItem>();

  flatData.forEach((item) => {
    // Get or create Category
    const categoryKey = item.category;
    let categoryNode = categoryMap.get(categoryKey);
    
    if (!categoryNode) {
      categoryNode = {
        id: `cat-${categoryKey}`,
        name: item.category,
        children: [],
        level: 0,
        type: 'category',
      };
      categoryMap.set(categoryKey, categoryNode);
      tree.push(categoryNode);
    }

    // Get or create Sub Category 1
    const subCat1Key = `${categoryKey}-${item.subCategory1}`;
    let subCat1Node = subCategory1Map.get(subCat1Key);
    
    if (!subCat1Node) {
      subCat1Node = {
        id: `sub1-${subCat1Key}`,
        name: item.subCategory1,
        children: [],
        level: 1,
        type: 'subcategory1',
      };
      subCategory1Map.set(subCat1Key, subCat1Node);
      categoryNode.children!.push(subCat1Node);
    }

    // Get or create Sub Category 2
    const subCat2Key = `${subCat1Key}-${item.subCategory2}`;
    let subCat2Node = subCategory2Map.get(subCat2Key);
    
    if (!subCat2Node) {
      subCat2Node = {
        id: `sub2-${subCat2Key}`,
        name: item.subCategory2,
        children: [],
        level: 2,
        type: 'subcategory2',
      };
      subCategory2Map.set(subCat2Key, subCat2Node);
      subCat1Node.children!.push(subCat2Node);
    }

    // Create Item node
    const itemNode: TreeItem = {
      id: `item-${item.itemCode}`,
      name: `${item.itemCode} - ${item.description}`,
      quantity: item.quantity,
      rate: item.rate,
      level: 3,
      type: 'item',
    };
    
    subCat2Node.children!.push(itemNode);
  });

  return tree;
};

export const calculateTotal = (quantity?: number, rate?: number): number => {
  if (quantity && rate) {
    return quantity * rate;
  }
  return 0;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};