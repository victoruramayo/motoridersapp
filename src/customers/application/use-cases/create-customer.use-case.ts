import { Inject, Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { Customer } from '../../domain/entities/customer.entity';
import { CustomerId } from '../../domain/value-objects/customer-id.vo';
import { CustomerName } from '../../domain/value-objects/customer-name.vo';
import { Email } from '../../domain/value-objects/email.vo';
import { Phone } from '../../domain/value-objects/phone.vo';
import { Address } from '../../domain/value-objects/address.vo';
import { City } from '../../domain/value-objects/city.vo';
import { PostalCode } from '../../domain/value-objects/postal-code.vo';

export interface CreateCustomerCommand {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

@Injectable()
export class CreateCustomerUseCase {
  constructor(
    @Inject(CustomerRepository)
    private readonly customerRepository: CustomerRepository,
  ) {}

  async execute(command: CreateCustomerCommand): Promise<Customer> {
    const customer = Customer.create({
      id: CustomerId.create(),
      firstName: new CustomerName(command.firstName, 'First name'),
      lastName: new CustomerName(command.lastName, 'Last name'),
      email: new Email(command.email),
      phone: new Phone(command.phone),
      address: new Address(command.address),
      city: new City(command.city),
      postalCode: new PostalCode(command.postalCode),
    });

    return await this.customerRepository.save(customer);
  }
}
