import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { GetAllCustomersUseCase } from '../../../application/use-cases/get-all-customers.use-case';
import { GetCustomerByIdUseCase } from '../../../application/use-cases/get-customer-by-id.use-case';
import { CreateCustomerUseCase } from '../../../application/use-cases/create-customer.use-case';
import { UpdateCustomerUseCase } from '../../../application/use-cases/update-customer.use-case';
import { DeleteCustomerUseCase } from '../../../application/use-cases/delete-customer.use-case';
import { GrantCreditToCustomerUseCase } from '../../../application/use-cases/grant-credit-to-customer.use-case';
import { CreateCustomerDto } from '../dtos/create-customer.dto';
import { UpdateCustomerDto } from '../dtos/update-customer.dto';
import { FindAllCustomersFiltersDto } from '../dtos/find-all-customers-filters.dto';
import { Criteria } from '../../../../common/domain/criteria/criteria';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly getAllCustomersUseCase: GetAllCustomersUseCase,
    private readonly getCustomerByIdUseCase: GetCustomerByIdUseCase,
    private readonly createCustomerUseCase: CreateCustomerUseCase,
    private readonly updateCustomerUseCase: UpdateCustomerUseCase,
    private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
    private readonly grantCreditToCustomerUseCase: GrantCreditToCustomerUseCase,
  ) {}

  @Get()
  async findAll(@Query() query: FindAllCustomersFiltersDto) {
    const criteria = Criteria.fromValues(query.orderBy, query.orderType);

    const customers = await this.getAllCustomersUseCase.execute(criteria);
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

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteCustomerUseCase.execute(id);
  }

  @Post(':id/grant-credit')
  async grantCredit(@Param('id') id: string) {
    const customer = await this.grantCreditToCustomerUseCase.execute(id);
    return customer.toPrimitives();
  }
}
