export type Environment = {
  id: string;
  userId: string;
  name: string;
  variables: Record<string, string>;
  createdAt?: string;
  updatedAt?: string;
};

export type Environments = Record<string, Environment>;
export type EnvironmentMap = Environment[];
