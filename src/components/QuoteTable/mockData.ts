import { Quote } from "./types";
import { faker } from "@faker-js/faker";

const generateUniqueId = (index: number): string => {
  const randomStr = Math.random().toString(36).slice(2, 8);
  return `q-${index + 1}-${randomStr}`;
};

const generateMaterialCosts = (): {
  firstCost: number;
  componentMaterialCosting: {
    materialDescription: string;
    costPerSellingUnit: number;
  }[];
} => {
  const materialCount = Math.floor(Math.random() * 3) + 2;
  const materials = Array.from({ length: materialCount }, () => ({
    materialDescription: faker.commerce.productMaterial(),
    costPerSellingUnit: parseFloat(faker.commerce.price()),
  }));

  const totalMaterialCost = materials.reduce(
    (sum, m) => sum + m.costPerSellingUnit,
    0
  );
  const firstCost = parseFloat(
    (totalMaterialCost * (1 + Math.random() * 0.2 + 0.1)).toFixed(2)
  );

  return { firstCost, componentMaterialCosting: materials };
};

export const ALL_QUOTES: Quote[] = Array.from({ length: 1000 }, (_, index) => {
  const { firstCost, componentMaterialCosting } = generateMaterialCosts();
  const isCommitted = Math.random() > 0.7;

  return {
    id: generateUniqueId(index),
    quoteName: `Quote #${index + 1}`,
    itemName: faker.commerce.productName(),
    itemDescription: faker.lorem.paragraph(2),
    quoteDate: faker.date.past({ years: 1 }).toISOString(),
    committedFlag: isCommitted,
    supplier: {
      name: faker.company.name(),
    },
    fobPort: {
      countryOfOrigin: faker.location.country(),
    },
    costing: {
      firstCost,
      componentMaterialCosting,
    },
    clubCosting: {
      retailPrice: parseFloat((firstCost * (Math.random() + 1.5)).toFixed(2)),
    },
  };
});

const allIds = ALL_QUOTES.map((q) => q.id);
const hasDuplicateIds = new Set(allIds).size !== allIds.length;
if (hasDuplicateIds) {
  console.warn("警告：生成的Quote数据中存在重复ID！");
} else {
  console.log("✅ 所有Quote ID均唯一");
}

export const LOCAL_STORAGE_KEY = "quoteTableData";
