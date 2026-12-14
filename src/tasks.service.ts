import { Injectable } from "@nestjs/common";
import { TasksRepository } from "./repositories/tasks.repository.js";
import { Task } from "./generated/prisma/client.js";

@Injectable()
export class TasksService {
    constructor(private tasksRepository: TasksRepository) {}

    async create(title: string): Promise<Task>{
        return this.tasksRepository.create(title);
    }
    async findAll(): Promise<Task[]>{
        return this.tasksRepository.findAll();
    }
    async findOne(id: string): Promise<Task>{
        const task = await this.tasksRepository.findOne(id);
        if (!task){
            throw new Error(`Task with id ${id} not found`);
        }
        return task;
    }
}