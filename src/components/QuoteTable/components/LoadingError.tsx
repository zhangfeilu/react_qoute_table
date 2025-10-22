import React from "react";

interface LoadingErrorProps {
  isLoading: boolean;
  error: string | null;
  dataLength: number;
  onRetry: () => void;
}

const LoadingError: React.FC<LoadingErrorProps> = ({
  isLoading,
  error,
  dataLength,
  onRetry,
}) => {
  // 加载中且无数据
  if (isLoading && dataLength === 0) {
    return <div className="loading">Loading quotes data...</div>;
  }

  // 错误状态
  if (error) {
    return (
      <div className="error-container">
        <p className="error">{error}</p>
        <button className="btn retry-btn" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  // 无数据状态（非加载/错误）
  if (dataLength === 0 && !isLoading && !error) {
    return (
      <div className="no-data">
        No quotes found. Please try adjusting your filters.
      </div>
    );
  }

  // 正常状态下不渲染
  return null;
};

export default LoadingError;
