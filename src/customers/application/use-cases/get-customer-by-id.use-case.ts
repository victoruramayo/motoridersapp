import { Inject, Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { Customer } from '../../domain/entities/customer.entity';
import { DomainValidationException } from '../../domain/exceptions/domain-validation.exception';

@Injectable()
export class GetCustomerByIdUseCase {
  constructor(
    @Inject(CustomerRepository)
    private readonly customerRepository: CustomerRepository,
  ) {}

  async execute(id: string): Promise<Customer> {
    const customer = await this.customerRepository.findById(id);

    if (!customer) {
      throw new DomainValidationException(`Customer with id ${id} not found`);
    }

    return customer;
  }
}
