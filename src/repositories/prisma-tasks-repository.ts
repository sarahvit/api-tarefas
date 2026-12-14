import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service.js";
import { Task } from "../generated/prisma/client.js";
import { TasksRepository } from "./tasks.repository.js";


@Injectable()
export class PrismaTasksRepository implements TasksRepository {
    constructor(private prisma: PrismaService) {}
    
    async create(title: string ): Promise<Task>{
        return this.prisma.task.create(
            {
                data: {
                    title,
                },
            }
        );
    }

}
