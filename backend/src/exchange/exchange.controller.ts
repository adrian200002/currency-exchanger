import { Body, Controller, Get, Post } from '@nestjs/common';
import { ExchangeService } from './exchange.service';
import { CreateTransactionDTO } from './types/create-transaction.dto';

@Controller('exchange')
export class ExchangeController {
  constructor(private readonly exchangeService: ExchangeService) {}

  @Get('rate')
  async getRate(): Promise<{ rate: number }> {
    const rate = await this.exchangeService.getRate();
    return { rate };
  }

  @Post('transaction')
  async createTransaction(@Body() body: CreateTransactionDTO) {
    return this.exchangeService.createTransaction(body.amount);
  }
}
