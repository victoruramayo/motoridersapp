import { Inject, Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { Customer } from '../../domain/entities/customer.entity';
import { GetCustomerByIdUseCase } from './get-customer-by-id.use-case';

export interface UpdateCustomerCommand {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

@Injectable()
export class UpdateCustomerUseCase {
  constructor(
    @Inject(CustomerRepository)
    private readonly customerRepository: CustomerRepository,
    private readonly getCustomerByIdUseCase: GetCustomerByIdUseCase,
  ) {}

  async execute(command: UpdateCustomerCommand): Promise<Customer> {
    // Verificamos que existe (lanza error si no existe)
    const existingCustomer = await this.getCustomerByIdUseCase.execute(
      command.id,
    );

    const updatedCustomer = Customer.fromPrimitives({
      id: command.id,
      firstName: command.firstName,
      lastName: command.lastName,
      email: command.email,
      phone: command.phone,
      address: command.address,
      city: command.city,
      postalCode: command.postalCode,
      hasAvailableCredit: existingCustomer.hasAvailableCredit,
    });

    return await this.customerRepository.save(updatedCustomer);
  }
}
