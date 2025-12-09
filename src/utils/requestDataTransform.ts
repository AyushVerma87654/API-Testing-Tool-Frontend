import { Row } from "../models/request";

export const rowsToObject = (rows: Row[]): Record<string, string> => {
  const result: Record<string, string> = {};
  rows.forEach((row) => {
    if (row.key) result[row.key] = row.value;
  });
  return result;
};

export const objectToRowsArray = (obj: Record<string, string>): Row[] => {
  return Object.entries(obj).map(([key, value]) => ({
    id: crypto.randomUUID(),
    key,
    value,
  }));
};
