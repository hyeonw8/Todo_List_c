export type Todos = TodoItem[];

export type TodoItem = {
  id: number;
  tenantId: string;
  name: string;
  memo: string | null;
  imageUrl: string | null;
  isCompleted: boolean;
};

export type UpdateTodoParams = {
  name?: string;
  memo?: string | null;
  imageUrl?: string | null;
  isCompleted?: boolean;
};

export type TodoContents = {
  name: string;
  memo: string;
  imageUrl: string;
  isCompleted: boolean;
};