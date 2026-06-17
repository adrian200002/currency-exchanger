import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { ExchangeModule } from './exchange/exchange.module';

@Module({
  imports: [ConfigModule.forRoot(), ExchangeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
