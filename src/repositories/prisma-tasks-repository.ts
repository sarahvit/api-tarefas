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

    async findAll(): Promise<Task[]>{
        return this.prisma.task.findMany();
    }

    async findOne(id: string): Promise<Task | null>{
        return this.prisma.task.findUnique({
            where: {
                id: id,
            }
        });
    }
}
