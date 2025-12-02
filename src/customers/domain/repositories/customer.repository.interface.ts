import { Customer } from '../entities/customer.entity';

export interface CustomerRepository {
  findAll(): Promise<Customer[]>;
  findById(id: string): Promise<Customer | null>;
  save(customer: Customer): Promise<Customer>;
}

export const CustomerRepository = Symbol('CustomerRepository');
