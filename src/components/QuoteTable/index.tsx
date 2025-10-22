import React, { useState, useEffect, useCallback } from "react";
import { fetchQuotes, saveQuote } from "./api";
import { Quote, PaginationParams, EditState, EditableField } from "./types";
import QuoteTableHeader from "./components/QuoteTableHeader";
import QuoteTableRow from "./components/QuoteTableRow";
import QuoteSubRow from "./components/QuoteSubRow";
import Pagination from "./components/Pagination";
import LoadingError from "./components/LoadingError";
import "./QuoteTable.css";

const QuoteTable: React.FC = (): React.ReactElement | null => {
  const [pagination, setPagination] = useState<PaginationParams>({
    page: 1,
    pageSize: 10,
  });
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [editState, setEditState] = useState<EditState>({
    editingId: null,
    originalData: null,
    unsavedFields: {},
  });

  const loadQuotes = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchQuotes(pagination);
      setQuotes(response.data);
      setTotalCount(response.total);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError("Failed to load quotes. Please try again later.");
      console.error("Load quotes error:", err);
    } finally {
      setIsLoading(false);
    }
  }, [pagination]);

  useEffect(() => {
    const initLoad = async (): Promise<void> => {
      await loadQuotes();
    };
    initLoad();
  }, [loadQuotes]);

  const handleToggleExpand = (id: string): void => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  const handleStartEditing = (quote: Quote): void => {
    if (editState.editingId && editState.editingId !== quote.id) {
      handleCancelEditing();
    }
    setEditState({
      editingId: quote.id,
      originalData: structuredClone(quote),
      unsavedFields: {},
    });
  };

  const handleCancelEditing = (): void => {
    if (!editState.editingId || !editState.originalData) return;
    setQuotes((prev) =>
      prev.map((q) =>
        q.id === editState.editingId ? editState.originalData! : q
      )
    );
    setEditState({ editingId: null, originalData: null, unsavedFields: {} });
  };

  const handleSaveEditing = async (): Promise<void> => {
    if (!editState.editingId) return;
    const editingQuote = quotes.find((q) => q.id === editState.editingId);
    if (!editingQuote) return;

    setIsLoading(true);
    try {
      await saveQuote(editingQuote);
      setEditState({ editingId: null, originalData: null, unsavedFields: {} });
      await loadQuotes();
    } catch (err) {
      setError("Failed to save changes. Please try again.");
      console.error("Save quote error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFieldChange = (
    field: EditableField,
    value: string | number | boolean
  ): void => {
    if (!editState.editingId) return;

    setQuotes((prev) =>
      prev.map((quote) => {
        if (quote.id !== editState.editingId) return quote;

        const updatedQuote = structuredClone(quote);
        switch (field) {
          case "firstCost":
            updatedQuote.costing.firstCost = Number(value);
            break;
          case "retailPrice":
            updatedQuote.clubCosting.retailPrice = Number(value);
            break;
          case "quoteDate":
            updatedQuote.quoteDate = `${value as string}T00:00:00Z`;
            break;
          case "committedFlag":
            updatedQuote.committedFlag = Boolean(value);
            break;
          default:
            break;
        }
        return updatedQuote;
      })
    );

    setEditState((prev) => ({
      ...prev,
      unsavedFields: { ...prev.unsavedFields, [field]: true },
    }));
  };

  const handlePageChange = (newPage: number): void => {
    if (newPage < 1 || newPage > totalPages) return;
    setPagination((prev) => ({ ...prev, page: newPage }));
    setExpandedRows(new Set());
    if (editState.editingId) handleCancelEditing();
  };

  const handlePageSizeChange = (newSize: number): void => {
    setPagination((prev) => ({ ...prev, pageSize: newSize, page: 1 }));
    setExpandedRows(new Set());
    if (editState.editingId) handleCancelEditing();
  };

  return (
    <div className="quote-table-container">
      <h2>Supplier Quote Management</h2>

      <LoadingError
        isLoading={isLoading}
        error={error}
        dataLength={quotes.length}
        onRetry={async () => await loadQuotes()}
      />

      {!error && (
        <table className="main-table">
          <QuoteTableHeader />
          <tbody>
            {quotes.map((quote) => (
              <React.Fragment key={quote.id}>
                <QuoteTableRow
                  quote={quote}
                  isEditing={editState.editingId === quote.id}
                  isExpanded={expandedRows.has(quote.id)}
                  unsavedFields={editState.unsavedFields}
                  isLoading={isLoading}
                  onToggleExpand={handleToggleExpand}
                  onStartEditing={handleStartEditing}
                  onCancelEditing={handleCancelEditing}
                  onSaveEditing={handleSaveEditing}
                  onFieldChange={handleFieldChange}
                />

                <QuoteSubRow
                  materials={quote.costing.componentMaterialCosting}
                  isExpanded={expandedRows.has(quote.id)}
                />
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}

      {totalCount > 0 && !error && (
        <Pagination
          currentPage={pagination.page}
          pageSize={pagination.pageSize}
          totalCount={totalCount}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      )}
    </div>
  );
};

export default QuoteTable;
