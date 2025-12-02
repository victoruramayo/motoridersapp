import { Customer } from '../entities/customer.entity';

export interface CustomerRepository {
  findAll(): Promise<Customer[]>;
  save(customer: Customer): Promise<Customer>;
}

export const CustomerRepository = Symbol('CustomerRepository');
