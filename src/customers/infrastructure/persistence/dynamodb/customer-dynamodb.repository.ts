import { Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../../domain/repositories/customer.repository.interface';
import { Customer } from '../../../domain/entities/customer.entity';

@Injectable()
export class CustomerDynamoDBRepository implements CustomerRepository {
  findAll(): Promise<Customer[]> {
    return new Promise((resolve) => {
      resolve([]);
    });
  }
}
