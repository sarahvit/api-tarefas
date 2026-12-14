import { Injectable, Provider } from '@nestjs/common';

@Injectable()
export class AppService {
  static PrismaService: Provider;
  getHello(): string {
    return 'Hello World!';
  }
}
