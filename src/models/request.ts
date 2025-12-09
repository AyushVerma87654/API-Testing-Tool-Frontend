export type Request = {
  id: string;
  userId: string;
  collectionId?: string;
  name: string;
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  headers?: Record<string, string>;
  params?: Record<string, string>;
  body?: Record<string, any>;
  auth?: Record<string, any>;
  response?: any;
  createdAt?: string;
  updatedAt?: string;
};

export type Requests = Record<string, Request>;
export type RequestMap = Request[];

export type Row = {
  id: string;
  key: string;
  value: string;
};
