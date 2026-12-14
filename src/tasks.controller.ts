import { Body, Controller, Post } from "@nestjs/common";
import { TasksService } from "./tasks.service.js";
import { CreateTasksDto } from "./dtos/create-task.dto.js";


@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService){}

    @Post()
    async create(@Body() body: CreateTasksDto){
        return this.tasksService.create(body.title);
    }

}

