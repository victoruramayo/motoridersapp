import { Module } from '@nestjs/common';
import { CustomersController } from './infrastructure/web/controllers/customers.controller';
import { GetAllCustomersUseCase } from './application/use-cases/get-all-customers.use-case';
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
  ],
})
export class CustomersModule {}
