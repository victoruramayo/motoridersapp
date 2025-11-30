import { CustomerId } from '../value-objects/customer-id.vo';
import { CustomerName } from '../value-objects/customer-name.vo';
import { Email } from '../value-objects/email.vo';
import { Phone } from '../value-objects/phone.vo';
import { Address } from '../value-objects/address.vo';
import { City } from '../value-objects/city.vo';
import { PostalCode } from '../value-objects/postal-code.vo';
import { Credit } from '../value-objects/credit.vo';

export interface CreateCustomerProps {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  availableCredit: number;
}

export class Customer {
  readonly id: CustomerId;
  readonly firstName: CustomerName;
  readonly lastName: CustomerName;
  readonly email: Email;
  readonly phone: Phone;
  readonly address: Address;
  readonly city: City;
  readonly postalCode: PostalCode;
  readonly credit: Credit;

  private constructor(params: {
    id: CustomerId;
    firstName: CustomerName;
    lastName: CustomerName;
    email: Email;
    phone: Phone;
    address: Address;
    city: City;
    postalCode: PostalCode;
    credit: Credit;
  }) {
    this.id = params.id;
    this.firstName = params.firstName;
    this.lastName = params.lastName;
    this.email = params.email;
    this.phone = params.phone;
    this.address = params.address;
    this.city = params.city;
    this.postalCode = params.postalCode;
    this.credit = params.credit;
  }

  static create(params: {
    id: CustomerId;
    firstName: CustomerName;
    lastName: CustomerName;
    email: Email;
    phone: Phone;
    address: Address;
    city: City;
    postalCode: PostalCode;
    credit: Credit;
  }): Customer {
    return new Customer(params);
  }

  static fromPrimitives(data: CreateCustomerProps): Customer {
    return new Customer({
      id: CustomerId.fromString(data.id),
      firstName: new CustomerName(data.firstName, 'First name'),
      lastName: new CustomerName(data.lastName, 'Last name'),
      email: new Email(data.email),
      phone: new Phone(data.phone),
      address: new Address(data.address),
      city: new City(data.city),
      postalCode: new PostalCode(data.postalCode),
      credit: new Credit(data.availableCredit),
    });
  }

  withAddedCredit(amount: number): Customer {
    return new Customer({
      ...this,
      credit: this.credit.add(amount),
    });
  }

  getFullName(): string {
    return `${this.firstName.value} ${this.lastName.value}`;
  }

  toPrimitives(): Record<string, any> {
    return {
      id: this.id.value,
      firstName: this.firstName.value,
      lastName: this.lastName.value,
      email: this.email.value,
      phone: this.phone.value,
      address: this.address.value,
      city: this.city.value,
      postalCode: this.postalCode.value,
      availableCredit: this.credit.value,
    };
  }
}
