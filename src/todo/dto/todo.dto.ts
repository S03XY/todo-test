import {
  IsArray,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Order, Priority, Status } from '../schema/todo.schema';

export class TodoDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(120)
  title: string;

  @IsOptional()
  @IsString()
  @Length(500)
  description?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority: Priority;

  @IsOptional()
  @IsEnum(Status)
  status: Status;

  @IsOptional()
  @IsDateString()
  dueDate: string;

  @IsOptional()
  @IsDateString()
  @Length(10)
  @IsArray({ each: true })
  tags: string[];
}

export class GetTodosDto {
  @IsOptional()
  @IsEnum(Priority)
  priority: Priority;

  @IsOptional()
  @IsEnum(Status)
  status: Status;

  @IsOptional()
  @IsString()
  q: string;

  @IsOptional()
  @IsDateString()
  @Length(10)
  @IsArray({ each: true })
  tags: string[];

  @IsOptional()
  @IsEnum(Order)
  order: Order;
}
