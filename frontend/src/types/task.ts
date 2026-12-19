export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  userId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  userId?: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface User {
  id: string;
  email: string;
  isActive: boolean;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export type TaskFilter = 'all' | 'active' | 'completed';
