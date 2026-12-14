import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { TasksService } from "./tasks.service.js";
import { CreateTasksDto } from "./dtos/create-task.dto.js";
import { UpdateTaskDto } from "./dtos/update-task.dto.js";


@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService){}

    @Post()
    async create(@Body() body: CreateTasksDto){
        return this.tasksService.create(body.title);
    }
    @Get()
    async findAll(){
        return this.tasksService.findAll();
    }
    @Get(':id')
    async findOne(@Param('id') id: string){
        return this.tasksService.findOne(id);
    }
    @Put(':id')
    async update(@Param('id') id: string, @Body() body: UpdateTaskDto  ){
        return this.tasksService.update(id, body.title, body.completed);
    }
    @Delete(':id')
    async delete(@Param('id') id: string){
        return this.tasksService.delete(id);
    }
}

