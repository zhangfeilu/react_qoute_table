import React from "react";

const QuoteTableHeader: React.FC = () => {
  return (
    <thead>
      <tr>
        <th className="expand-col">Expand</th>
        <th className="item-name-col">Item Name</th>
        <th className="description-col">Item Description</th>
        <th className="supplier-col">Supplier</th>
        <th className="date-col">Quote Date</th>
        <th className="cost-col">First Cost</th>
        <th className="retail-col">Retail Price</th>
        <th className="committed-col">Committed</th>
        <th className="action-col">Actions</th>
      </tr>
    </thead>
  );
};

export default QuoteTableHeader;
