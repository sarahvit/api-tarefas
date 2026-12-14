import { Task } from "../generated/prisma/client.js";


export abstract class TasksRepository {
    abstract create(title: string): Promise<Task>;
    abstract findAll(): Promise<Task[]>;
    abstract findOne(id: string): Promise<Task | null>;
    abstract update(id: string, title: string, completed: boolean): Promise<Task | null>;
    abstract delete(id: string): Promise<boolean>;
}