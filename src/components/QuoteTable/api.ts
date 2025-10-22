import { PaginationParams, PaginatedResponse, Quote } from "./types";
import { ALL_QUOTES, LOCAL_STORAGE_KEY } from "./mockData";

const getStoredData = (): Quote[] => {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [...ALL_QUOTES];
};

const saveDataToStorage = (data: Quote[]): void => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
};

export const fetchQuotes = async (
  params: PaginationParams
): Promise<PaginatedResponse> => {
  const { page, pageSize } = params;

  const allData = getStoredData();
  const total = allData.length;

  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentPageData = allData.slice(startIndex, endIndex);

  return {
    data: currentPageData,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
};

export const saveQuote = async (updatedQuote: Quote): Promise<Quote> => {
  const allData = getStoredData();
  const updatedData = allData.map((quote) =>
    quote.id === updatedQuote.id ? updatedQuote : quote
  );

  saveDataToStorage(updatedData);
  return updatedQuote;
};
