import { Inject, Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { Customer } from '../../domain/entities/customer.entity';
import { Criteria } from '../../../common/domain/criteria/criteria';

@Injectable()
export class GetAllCustomersUseCase {
  constructor(
    @Inject(CustomerRepository)
    private readonly customerRepository: CustomerRepository,
  ) {}

  async execute(criteria?: Criteria): Promise<Customer[]> {
    return this.customerRepository.findAll(criteria);
  }
}
