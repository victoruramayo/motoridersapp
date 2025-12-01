import { Controller, Get } from '@nestjs/common';
import { GetAllCustomersUseCase } from '../../../application/use-cases/get-all-customers.use-case';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly getAllCustomersUseCase: GetAllCustomersUseCase,
  ) {}

  @Get()
  async findAll() {
    const customers = await this.getAllCustomersUseCase.execute();
    return customers.map((customer) => customer.toPrimitives());
  }
}
