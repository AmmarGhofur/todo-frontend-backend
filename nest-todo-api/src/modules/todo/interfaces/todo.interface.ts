export interface ITodo {
  title: string;
  description: string;
  completed: boolean;
  priority: string;
  dueDate?: string;
  createdAt: Date;
  updatedAt: Date;
}
