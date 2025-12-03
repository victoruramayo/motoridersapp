import { Inject, Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { GetCustomerByIdUseCase } from './get-customer-by-id.use-case';

@Injectable()
export class DeleteCustomerUseCase {
  constructor(
    @Inject(CustomerRepository)
    private readonly customerRepository: CustomerRepository,
    private readonly getCustomerByIdUseCase: GetCustomerByIdUseCase,
  ) {}

  async execute(id: string): Promise<boolean> {
    await this.getCustomerByIdUseCase.execute(id);

    return await this.customerRepository.delete(id);
  }
}
