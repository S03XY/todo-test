export class TodoSchema {
  id: number;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate: string | null;
  tags: string[];
  createdAt: string;
  completedAt?: string | null;
  updatedAt: string | null;
}

export enum Priority {
  low = 'low',
  medium = 'medium',
  high = 'high',
}

export enum Status {
  todo = 'todo',
  in_progress = 'in_progress',
  done = 'done',
}
export enum Order {
  asc = 'asc',
  desc = 'desc',
}
