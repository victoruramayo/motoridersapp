import { Customer } from '../entities/customer.entity';
import { Criteria } from '../../../common/domain/criteria/criteria';

export interface CustomerRepository {
  findAll(criteria?: Criteria): Promise<Customer[]>;
  findById(id: string): Promise<Customer | null>;
  save(customer: Customer): Promise<Customer>;
  delete(id: string): Promise<boolean>;
}

export const CustomerRepository = Symbol('CustomerRepository');
