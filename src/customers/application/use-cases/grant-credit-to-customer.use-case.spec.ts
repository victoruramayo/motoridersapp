/* eslint-disable @typescript-eslint/unbound-method */
import { GrantCreditToCustomerUseCase } from './grant-credit-to-customer.use-case';
import { GetCustomerByIdUseCase } from './get-customer-by-id.use-case';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { Customer } from '../../domain/entities/customer.entity';
import { CustomerId } from '../../domain/value-objects/customer-id.vo';
import { CustomerName } from '../../domain/value-objects/customer-name.vo';
import { Email } from '../../domain/value-objects/email.vo';
import { Phone } from '../../domain/value-objects/phone.vo';
import { Address } from '../../domain/value-objects/address.vo';
import { City } from '../../domain/value-objects/city.vo';
import { PostalCode } from '../../domain/value-objects/postal-code.vo';

describe('GrantCreditToCustomerUseCase', () => {
  let useCase: GrantCreditToCustomerUseCase;
  let mockRepository: jest.Mocked<CustomerRepository>;
  let mockGetCustomerByIdUseCase: jest.Mocked<GetCustomerByIdUseCase>;
  const customerId = '123e4567-e89b-12d3-a456-426614174000';

  const mockCustomer = Customer.create({
    id: CustomerId.fromString(customerId),
    firstName: new CustomerName('John', 'First name'),
    lastName: new CustomerName('Doe', 'Last name'),
    email: new Email('john.doe@example.com'),
    phone: new Phone('+1234567890'),
    address: new Address('123 Main St'),
    city: new City('Guadalajara'),
    postalCode: new PostalCode('10001'),
  });

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
    };

    mockGetCustomerByIdUseCase = {
      execute: jest.fn(),
    } as unknown as jest.Mocked<GetCustomerByIdUseCase>;

    useCase = new GrantCreditToCustomerUseCase(
      mockRepository,
      mockGetCustomerByIdUseCase,
    );
  });

  it('should grant credit to a customer', async () => {
    mockGetCustomerByIdUseCase.execute.mockResolvedValue(mockCustomer);
    mockRepository.save.mockImplementation((customer) =>
      Promise.resolve(customer),
    );

    const result = await useCase.execute(customerId);

    expect(mockGetCustomerByIdUseCase.execute).toHaveBeenCalledWith(customerId);
    expect(mockRepository.save).toHaveBeenCalled();
    expect(result.hasAvailableCredit).toBe(true);
  });

  it('should throw error when customer does not exist', async () => {
    mockGetCustomerByIdUseCase.execute.mockRejectedValue(
      new Error(`Customer with id ${customerId} not found`),
    );

    await expect(useCase.execute(customerId)).rejects.toThrow(
      `Customer with id ${customerId} not found`,
    );

    expect(mockGetCustomerByIdUseCase.execute).toHaveBeenCalledWith(customerId);
    expect(mockRepository.save).not.toHaveBeenCalled();
  });
});
