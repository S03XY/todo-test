import { Body, Controller, Get, Patch, Post, Query } from '@nestjs/common';
import { TodoService } from './todo.service';
import { GetTodosDto, TodoDto } from './dto/todo.dto';

@Controller()
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post('/todos')
  createTodo(@Body() data: TodoDto) {
    return this.todoService.createTodo(data);
  }

  @Get('/todos')
  getTodo(@Query() data: GetTodosDto) {
    return this.todoService.getTodo(data);
  }

  @Patch('')
  updateTodo() {}
}
