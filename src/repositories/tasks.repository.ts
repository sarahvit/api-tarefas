import { Task } from "../generated/prisma/client.js";


export abstract class TasksRepository {
    abstract create(title: string): Promise<Task>;
    
}