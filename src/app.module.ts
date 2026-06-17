import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { PlaygroundModule } from './playground/playground.module';

@Module({
  imports: [PlaygroundModule],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
