import { Injectable } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service.js";
import { Prisma, Task } from "../generated/prisma/client.js";
import { TasksRepository } from "./tasks.repository.js";


@Injectable()
export class PrismaTasksRepository implements TasksRepository {
    constructor(private prisma: PrismaService) { }

    async create(title: string): Promise<Task> {
        return this.prisma.task.create(
            {
                data: {
                    title,
                },
            }
        );
    }

    async findAll(): Promise<Task[]> {
        return this.prisma.task.findMany();
    }

    async findOne(id: string): Promise<Task | null> {
        return this.prisma.task.findUnique({
            where: {
                id: id,
            }
        });
    }

    async update(id: string, title: string, completed: boolean): Promise<Task | null> {
        try {
            return await this.prisma.task.update({
                where: {
                    id: id,
                },
                data: {
                    title: title,
                    completed: completed,
                },
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
                return null;
            }
            throw error;
        }
    }

    async delete(id: string): Promise<boolean> {
        
        const result =  await this.prisma.task.deleteMany({
                where: {
                    id: id,
                },
            });
        return result.count > 0;
    }
}