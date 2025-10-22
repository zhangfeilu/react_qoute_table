import React from "react";
import { Quote, EditableField } from "../types";

const formatDate = (isoDate: string): string => isoDate.split("T")[0];
const formatCurrency = (amount: number): string => `$${amount.toFixed(2)}`;

interface QuoteTableRowProps {
  quote: Quote;
  isEditing: boolean;
  isExpanded: boolean;
  unsavedFields: Partial<Record<EditableField, boolean>>;
  isLoading: boolean;
  onToggleExpand: (id: string) => void;
  onStartEditing: (quote: Quote) => void;
  onCancelEditing: () => void;
  onSaveEditing: () => void;
  onFieldChange: (
    field: EditableField,
    value: string | number | boolean
  ) => void;
}

const QuoteTableRow: React.FC<QuoteTableRowProps> = ({
  quote,
  isEditing,
  isExpanded,
  unsavedFields,
  isLoading,
  onToggleExpand,
  onStartEditing,
  onCancelEditing,
  onSaveEditing,
  onFieldChange,
}) => {
  const renderEditableCell = (field: EditableField) => {
    const isUnsaved = unsavedFields[field];
    let fieldValue: string | number | boolean;

    switch (field) {
      case "quoteDate":
        fieldValue = formatDate(quote.quoteDate);
        break;
      case "firstCost":
        fieldValue = quote.costing.firstCost;
        break;
      case "retailPrice":
        fieldValue = quote.clubCosting.retailPrice;
        break;
      case "committedFlag":
        fieldValue = quote.committedFlag;
        break;
      default:
        fieldValue = "";
        break;
    }

    if (!isEditing) {
      return (
        // <div className={`cell-content ${isUnsaved ? "unsaved" : ""}`}>
        <div className={`cell-content`}>
          {field === "firstCost" || field === "retailPrice"
            ? formatCurrency(Number(fieldValue))
            : field === "committedFlag"
            ? (fieldValue as boolean)
              ? "Yes"
              : "No"
            : fieldValue}
        </div>
      );
    }

    switch (field) {
      case "quoteDate":
        return (
          <input
            type="date"
            value={fieldValue as string}
            onChange={(e) => onFieldChange(field, e.target.value)}
            className="edit-input date-input"
            disabled={isLoading}
          />
        );
      case "firstCost":
      case "retailPrice":
        return (
          <input
            type="number"
            step="0.01"
            min="0"
            value={fieldValue as number}
            onChange={(e) =>
              onFieldChange(
                field,
                e.target.value ? parseFloat(e.target.value) : 0
              )
            }
            className="edit-input number-input"
            disabled={isLoading}
          />
        );
      case "committedFlag":
        const selectValue = (fieldValue as boolean).toString();
        return (
          <select
            value={selectValue}
            onChange={(e) => onFieldChange(field, e.target.value === "true")}
            className="edit-input select-input"
            disabled={isLoading}
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        );
      default:
        return <div>{fieldValue}</div>;
    }
  };

  const renderActionButtons = () => {
    if (isEditing) {
      return (
        <div className="action-buttons">
          <button
            className="btn save-btn"
            onClick={onSaveEditing}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
          <button
            className="btn cancel-btn"
            onClick={onCancelEditing}
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>
      );
    }

    return (
      <button
        className="btn edit-btn"
        onClick={() => onStartEditing(quote)}
        disabled={isLoading}
      >
        Edit
      </button>
    );
  };

  return (
    <tr className={isEditing ? "editing-row unsaved-row" : ""}>
      <td className="expand-cell">
        <button
          className="expand-btn"
          onClick={() => onToggleExpand(quote.id)}
          disabled={isLoading}
        >
          {isExpanded ? "−" : "+"}
        </button>
      </td>

      <td className="item-name-cell">{quote.itemName}</td>
      <td className="description-cell">
        <div className="description-text">{quote.itemDescription}</div>
      </td>
      <td className="supplier-cell">{quote.supplier.name}</td>

      <td className="date-cell">{renderEditableCell("quoteDate")}</td>
      <td className="cost-cell">{renderEditableCell("firstCost")}</td>
      <td className="retail-cell">{renderEditableCell("retailPrice")}</td>
      <td className="committed-cell">{renderEditableCell("committedFlag")}</td>

      <td className="action-cell">{renderActionButtons()}</td>
    </tr>
  );
};

export default QuoteTableRow;
