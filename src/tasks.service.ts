import { Injectable } from "@nestjs/common";
import { TasksRepository } from "./repositories/tasks.repository.js";
import { Task } from "./generated/prisma/client.js";

@Injectable()
export class TasksService {
    constructor(private tasksRepository: TasksRepository) {}

    async create(title: string): Promise<Task>{
        return this.tasksRepository.create(title);
    }

}