import { Inject, Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { GetCustomerByIdUseCase } from './get-customer-by-id.use-case';
import { Customer } from '../../domain/entities/customer.entity';

@Injectable()
export class GrantCreditToCustomerUseCase {
  constructor(
    @Inject(CustomerRepository)
    private readonly customerRepository: CustomerRepository,
    private readonly getCustomerByIdUseCase: GetCustomerByIdUseCase,
  ) {}

  async execute(id: string): Promise<Customer> {
    const customer = await this.getCustomerByIdUseCase.execute(id);

    const customerWithCredit = customer.grantCredit();

    return await this.customerRepository.save(customerWithCredit);
  }
}
