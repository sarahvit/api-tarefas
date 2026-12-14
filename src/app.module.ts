import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './database/prisma.service.js';
import { TasksService } from './tasks.service.js';
import { PrismaTasksRepository } from './repositories/prisma-tasks-repository.js';
import { TasksController } from './tasks.controller.js';
import { TasksRepository } from './repositories/tasks.repository.js';

@Module({
  imports: [],
  controllers: [AppController, TasksController],
  providers: [AppService, PrismaService, TasksService, {
    provide: TasksRepository,
    useClass: PrismaTasksRepository
  }],
})
export class AppModule {}
