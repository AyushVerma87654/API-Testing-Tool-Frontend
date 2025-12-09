export type HistoryItem = {
  id: string;
  userId: string;
  requestId: string;
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  headers?: Record<string, string>;
  params?: Record<string, string>;
  body?: string;
  response?: string;
  status?: number;
  createdAt?: string;
};

export type History = Record<string, HistoryItem>;
export type HistoryMap = HistoryItem[];
