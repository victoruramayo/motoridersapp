/* eslint-disable @typescript-eslint/unbound-method */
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

describe('GetCustomerByIdUseCase', () => {
  let useCase: GetCustomerByIdUseCase;
  let mockRepository: jest.Mocked<CustomerRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
    } as jest.Mocked<CustomerRepository>;

    useCase = new GetCustomerByIdUseCase(mockRepository);
  });

  describe('execute', () => {
    it('should return a customer when found', async () => {
      const customerId = '550e8400-e29b-41d4-a716-446655440001';
      const customer = Customer.create({
        id: CustomerId.fromString(customerId),
        firstName: new CustomerName('Juan', 'First name'),
        lastName: new CustomerName('Pérez', 'Last name'),
        email: new Email('juan.perez@example.com'),
        phone: new Phone('+525512345678'),
        address: new Address('Av. Insurgentes Sur 1602'),
        city: new City('Ciudad de México'),
        postalCode: new PostalCode('03940'),
      });

      mockRepository.findById.mockResolvedValue(customer);

      const result = await useCase.execute(customerId);

      expect(result).toEqual(customer);
      expect(mockRepository.findById).toHaveBeenCalledTimes(1);
      expect(mockRepository.findById).toHaveBeenCalledWith(customerId);
    });

    it('should throw error when customer not found', async () => {
      const customerId = 'non-existent-id';
      mockRepository.findById.mockResolvedValue(null);

      await expect(useCase.execute(customerId)).rejects.toThrow(
        `Customer with id ${customerId} not found`,
      );
      expect(mockRepository.findById).toHaveBeenCalledTimes(1);
      expect(mockRepository.findById).toHaveBeenCalledWith(customerId);
    });
  });
});
