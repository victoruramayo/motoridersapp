import { Body, Controller, Get, Post } from '@nestjs/common';
import { GetAllCustomersUseCase } from '../../../application/use-cases/get-all-customers.use-case';
import { CreateCustomerUseCase } from '../../../application/use-cases/create-customer.use-case';
import { CreateCustomerDto } from '../dtos/create-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly getAllCustomersUseCase: GetAllCustomersUseCase,
    private readonly createCustomerUseCase: CreateCustomerUseCase,
  ) {}

  @Get()
  async findAll() {
    const customers = await this.getAllCustomersUseCase.execute();
    return customers.map((customer) => customer.toPrimitives());
  }

  @Post()
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    const customer =
      await this.createCustomerUseCase.execute(createCustomerDto);
    return customer.toPrimitives();
  }
}
