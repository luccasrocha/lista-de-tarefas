import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './entities/task.entity';

export interface CreateTaskDto {
  title: string;
  description?: string;
  userId: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  completed?: boolean;
}

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async findAll(userId: string): Promise<Task[]> {
    return this.taskRepository.findBy({ userId });
  }

  async findOne(id: string): Promise<Task | null> {
    return this.taskRepository.findOneBy({ id });
  }

  async create(dto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create({
      ...dto,
      status: TaskStatus.TODO,
    });
    return this.taskRepository.save(task);
  }

  async update(id: string, dto: UpdateTaskDto): Promise<Task | null> {
    await this.taskRepository.update(id, dto);
    return this.taskRepository.findOneBy({ id });
  }

  async remove(id: string): Promise<void> {
    await this.taskRepository.delete(id);
  }
}