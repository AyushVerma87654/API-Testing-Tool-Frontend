export type Collection = {
  id: string;
  userId: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type Collections = Record<string, Collection>;
export type CollectionMap = Collection[];
