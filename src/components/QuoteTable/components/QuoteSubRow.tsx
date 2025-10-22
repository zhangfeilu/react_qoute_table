import React from "react";
import { ComponentMaterialCosting } from "../types";

// 金额格式化工具
const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

interface QuoteSubRowProps {
  materials: ComponentMaterialCosting[];
  isExpanded: boolean;
}

const QuoteSubRow: React.FC<QuoteSubRowProps> = ({ materials, isExpanded }) => {
  // 未展开时不渲染
  if (!isExpanded) return null;

  return (
    <tr className="sub-row">
      <td colSpan={9} className="sub-cell">
        <div className="sub-content">
          <h4>Component Material Costing Details</h4>
          <table className="sub-table">
            <thead>
              <tr>
                <th>Material Description</th>
                <th>Cost Per Selling Unit ($)</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((material, index) => (
                <tr key={index}>
                  <td>{material.materialDescription}</td>
                  <td>{formatCurrency(material.costPerSellingUnit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </td>
    </tr>
  );
};

export default QuoteSubRow;
