/* eslint-disable @typescript-eslint/unbound-method */
import { UpdateCustomerUseCase } from './update-customer.use-case';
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

describe('UpdateCustomerUseCase', () => {
  let useCase: UpdateCustomerUseCase;
  let mockRepository: jest.Mocked<CustomerRepository>;
  let mockGetCustomerByIdUseCase: jest.Mocked<GetCustomerByIdUseCase>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest
        .fn()
        .mockImplementation((customer) => Promise.resolve(customer)),
      delete: jest.fn(),
    } as jest.Mocked<CustomerRepository>;

    mockGetCustomerByIdUseCase = {
      execute: jest.fn(),
    } as unknown as jest.Mocked<GetCustomerByIdUseCase>;

    useCase = new UpdateCustomerUseCase(
      mockRepository,
      mockGetCustomerByIdUseCase,
    );
  });

  describe('execute', () => {
    it('should update a customer with valid data', async () => {
      const customerId = '550e8400-e29b-41d4-a716-446655440001';
      const existingCustomer = Customer.create({
        id: CustomerId.fromString(customerId),
        firstName: new CustomerName('Juan', 'First name'),
        lastName: new CustomerName('Pérez', 'Last name'),
        email: new Email('juan.perez@example.com'),
        phone: new Phone('+525512345678'),
        address: new Address('Av. Insurgentes Sur 1602'),
        city: new City('Ciudad de México'),
        postalCode: new PostalCode('03940'),
      });

      const command = {
        id: customerId,
        firstName: 'Juan Carlos',
        lastName: 'Pérez García',
        email: 'juan.carlos@example.com',
        phone: '+525587654321',
        address: 'Nueva dirección 123',
        city: 'Guadalajara',
        postalCode: '44100',
      };

      mockGetCustomerByIdUseCase.execute.mockResolvedValue(existingCustomer);

      const result = await useCase.execute(command);

      expect(result.firstName.value).toBe('Juan Carlos');
      expect(result.lastName.value).toBe('Pérez García');
      expect(result.email.value).toBe('juan.carlos@example.com');
      expect(mockGetCustomerByIdUseCase.execute).toHaveBeenCalledWith(
        customerId,
      );
      expect(mockRepository.save).toHaveBeenCalledTimes(1);
    });

    it('should throw error when customer not found', async () => {
      const customerId = 'non-existent-id';
      const command = {
        id: customerId,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@example.com',
        phone: '+525512345678',
        address: 'Av. Insurgentes Sur 1602',
        city: 'Ciudad de México',
        postalCode: '03940',
      };

      mockGetCustomerByIdUseCase.execute.mockRejectedValue(
        new Error(`Customer with id ${customerId} not found`),
      );

      await expect(useCase.execute(command)).rejects.toThrow(
        `Customer with id ${customerId} not found`,
      );
      expect(mockRepository.save).not.toHaveBeenCalled();
    });

    it('should throw error when city is invalid', async () => {
      const customerId = '550e8400-e29b-41d4-a716-446655440001';
      const existingCustomer = Customer.create({
        id: CustomerId.fromString(customerId),
        firstName: new CustomerName('Juan', 'First name'),
        lastName: new CustomerName('Pérez', 'Last name'),
        email: new Email('juan.perez@example.com'),
        phone: new Phone('+525512345678'),
        address: new Address('Av. Insurgentes Sur 1602'),
        city: new City('Ciudad de México'),
        postalCode: new PostalCode('03940'),
      });

      const command = {
        id: customerId,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan@example.com',
        phone: '+525512345678',
        address: 'Av. Insurgentes Sur 1602',
        city: 'Cancun',
        postalCode: '03940',
      };

      mockGetCustomerByIdUseCase.execute.mockResolvedValue(existingCustomer);

      await expect(useCase.execute(command)).rejects.toThrow(
        'Invalid city. Must be one of: Ciudad de México, Guadalajara, Monterrey',
      );
      expect(mockRepository.save).not.toHaveBeenCalled();
    });
  });
});
