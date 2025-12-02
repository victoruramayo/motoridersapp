import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { GetAllCustomersUseCase } from '../../../application/use-cases/get-all-customers.use-case';
import { GetCustomerByIdUseCase } from '../../../application/use-cases/get-customer-by-id.use-case';
import { CreateCustomerUseCase } from '../../../application/use-cases/create-customer.use-case';
import { UpdateCustomerUseCase } from '../../../application/use-cases/update-customer.use-case';
import { CreateCustomerDto } from '../dtos/create-customer.dto';
import { UpdateCustomerDto } from '../dtos/update-customer.dto';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly getAllCustomersUseCase: GetAllCustomersUseCase,
    private readonly getCustomerByIdUseCase: GetCustomerByIdUseCase,
    private readonly createCustomerUseCase: CreateCustomerUseCase,
    private readonly updateCustomerUseCase: UpdateCustomerUseCase,
  ) {}

  @Get()
  async findAll() {
    const customers = await this.getAllCustomersUseCase.execute();
    return customers.map((customer) => customer.toPrimitives());
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const customer = await this.getCustomerByIdUseCase.execute(id);
    return customer.toPrimitives();
  }

  @Post()
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    const customer =
      await this.createCustomerUseCase.execute(createCustomerDto);
    return customer.toPrimitives();
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCustomerDto: UpdateCustomerDto,
  ) {
    const customer = await this.updateCustomerUseCase.execute({
      id,
      ...updateCustomerDto,
    });
    return customer.toPrimitives();
  }
}
