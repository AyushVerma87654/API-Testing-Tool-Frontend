export type Workspace = {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type Workspaces = Record<string, Workspace>;
export type WorkspaceMap = Workspace[];
