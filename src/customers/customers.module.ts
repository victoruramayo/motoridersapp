import { Module } from '@nestjs/common';
import { CustomersController } from './infrastructure/web/controllers/customers.controller';
import { GetAllCustomersUseCase } from './application/use-cases/get-all-customers.use-case';
import { GetCustomerByIdUseCase } from './application/use-cases/get-customer-by-id.use-case';
import { CreateCustomerUseCase } from './application/use-cases/create-customer.use-case';
import { UpdateCustomerUseCase } from './application/use-cases/update-customer.use-case';
import { DeleteCustomerUseCase } from './application/use-cases/delete-customer.use-case';
import { GrantCreditToCustomerUseCase } from './application/use-cases/grant-credit-to-customer.use-case';
import { CustomerDynamoDBRepository } from './infrastructure/persistence/dynamodb/customer-dynamodb.repository';
import { CustomerRepository } from './domain/repositories/customer.repository.interface';

@Module({
  controllers: [CustomersController],
  providers: [
    {
      provide: CustomerRepository,
      useClass: CustomerDynamoDBRepository,
    },
    GetAllCustomersUseCase,
    GetCustomerByIdUseCase,
    CreateCustomerUseCase,
    UpdateCustomerUseCase,
    DeleteCustomerUseCase,
    GrantCreditToCustomerUseCase,
  ],
})
export class CustomersModule {}
