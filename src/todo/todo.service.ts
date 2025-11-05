import { Injectable } from '@nestjs/common';
import { GetTodosDto, TodoDto } from './dto/todo.dto';
import { Priority, Status, TodoSchema } from './schema/todo.schema';

@Injectable()
export class TodoService {
  inMemoryTodo: TodoSchema[] = [];

  constructor() {}

  createTodo = ({
    title,
    description,
    dueDate,
    priority = Priority.medium,
    status = Status.todo,
    tags,
  }: TodoDto) => {
    const currentId = this.inMemoryTodo.length;

    const newTodo: TodoSchema = {
      id: currentId + 1,
      title: title,
      description: description,
      dueDate,
      priority,
      status,
      tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: null,
    };

    this.inMemoryTodo.push(newTodo);
    return { response: newTodo };
  };

  getTodo = (data: GetTodosDto) => {
    const filteredData = [];

    if (data.status) {
      this.inMemoryTodo.forEach((todo) => {
        if (todo.status === data.status) {
          filteredData.push(todo);
        }
      });
    }

    return { response: filteredData };
  };
}
