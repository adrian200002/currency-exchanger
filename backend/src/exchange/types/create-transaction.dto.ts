import { IsNumber, Max, Min } from 'class-validator';

export class CreateTransactionDTO {
  @IsNumber({}, { message: 'Value must be a number' })
  @Min(10, { message: 'Value must be greater than 10' })
  @Max(10000, { message: 'Value must be lower than 100000000' })
  amount!: number;
}
