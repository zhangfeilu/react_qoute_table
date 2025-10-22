import React from "react";

interface PaginationProps {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  pageSize,
  totalCount,
  totalPages,
  isLoading,
  onPageChange,
  onPageSizeChange,
}) => {
  // 计算当前页显示范围
  const startIndex = totalCount > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endIndex = Math.min(currentPage * pageSize, totalCount);

  // 禁用状态判断
  const isPrevDisabled = currentPage === 1 || isLoading;
  const isNextDisabled = currentPage === totalPages || isLoading;

  return (
    <div className="pagination-controls">
      <div className="page-info">
        Showing {startIndex} - {endIndex} of {totalCount} quotes
      </div>

      <div className="page-navigation">
        <button
          className="btn page-btn prev-btn"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={isPrevDisabled}
        >
          Previous
        </button>

        <span className="page-number">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="btn page-btn next-btn"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={isNextDisabled}
        >
          Next
        </button>

        <select
          className="page-size-select"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          disabled={isLoading}
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
          <option value={50}>50 per page</option>
        </select>
      </div>
    </div>
  );
};

export default Pagination;
