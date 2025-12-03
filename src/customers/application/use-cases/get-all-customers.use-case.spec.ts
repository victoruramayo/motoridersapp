/* eslint-disable @typescript-eslint/unbound-method */
import { GetAllCustomersUseCase } from './get-all-customers.use-case';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';
import { Customer } from '../../domain/entities/customer.entity';
import { CustomerId } from '../../domain/value-objects/customer-id.vo';
import { CustomerName } from '../../domain/value-objects/customer-name.vo';
import { Email } from '../../domain/value-objects/email.vo';
import { Phone } from '../../domain/value-objects/phone.vo';
import { Address } from '../../domain/value-objects/address.vo';
import { City } from '../../domain/value-objects/city.vo';
import { PostalCode } from '../../domain/value-objects/postal-code.vo';

describe('GetAllCustomersUseCase', () => {
  let useCase: GetAllCustomersUseCase;
  let mockRepository: jest.Mocked<CustomerRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
    } as jest.Mocked<CustomerRepository>;

    useCase = new GetAllCustomersUseCase(mockRepository);
  });

  describe('execute', () => {
    it('should return all customers from repository', async () => {
      const customer1 = Customer.create({
        id: CustomerId.create(),
        firstName: new CustomerName('Juan', 'First name'),
        lastName: new CustomerName('Pérez', 'Last name'),
        email: new Email('juan.perez@example.com'),
        phone: new Phone('+525512345678'),
        address: new Address('Av. Insurgentes Sur 1602'),
        city: new City('Ciudad de México'),
        postalCode: new PostalCode('03940'),
      });

      const customer2 = Customer.create({
        id: CustomerId.create(),
        firstName: new CustomerName('María', 'First name'),
        lastName: new CustomerName('García', 'Last name'),
        email: new Email('maria.garcia@example.com'),
        phone: new Phone('+523312345678'),
        address: new Address('Av. Chapultepec 480'),
        city: new City('Guadalajara'),
        postalCode: new PostalCode('44100'),
      });

      const expectedCustomers = [customer1, customer2];
      mockRepository.findAll.mockResolvedValue(expectedCustomers);

      const result = await useCase.execute();

      expect(result).toEqual(expectedCustomers);
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('should return empty array when no customers exist', async () => {
      mockRepository.findAll.mockResolvedValue([]);

      const result = await useCase.execute();

      expect(result).toEqual([]);
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('should include customers with granted credit', async () => {
      const customerWithoutCredit = Customer.create({
        id: CustomerId.fromString('550e8400-e29b-41d4-a716-446655440001'),
        firstName: new CustomerName('Juan', 'First name'),
        lastName: new CustomerName('Pérez', 'Last name'),
        email: new Email('juan.perez@example.com'),
        phone: new Phone('+525512345678'),
        address: new Address('Av. Insurgentes Sur 1602'),
        city: new City('Ciudad de México'),
        postalCode: new PostalCode('03940'),
      });

      const customerWithCredit = customerWithoutCredit.grantCredit();

      mockRepository.findAll.mockResolvedValue([
        customerWithoutCredit,
        customerWithCredit,
      ]);

      const result = await useCase.execute();

      expect(result).toHaveLength(2);
      expect(result[0].hasAvailableCredit).toBe(false);
      expect(result[1].hasAvailableCredit).toBe(true);
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('should propagate repository errors', async () => {
      const error = new Error('Database connection failed');
      mockRepository.findAll.mockRejectedValue(error);

      await expect(useCase.execute()).rejects.toThrow(
        'Database connection failed',
      );
      expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('should throw error when repository returns invalid email data', async () => {
      const invalidCustomerData = {
        id: '550e8400-e29b-41d4-a716-446655440001',
        firstName: 'Juan',
        lastName: 'García',
        email: 'invalid-email-format',
        phone: '+523312345678',
        address: 'Av. Chapultepec 480',
        city: 'Guadalajara',
        postalCode: '44100',
        hasAvailableCredit: false,
      };

      mockRepository.findAll.mockImplementation(() => {
        return Promise.resolve([Customer.fromPrimitives(invalidCustomerData)]);
      });

      await expect(useCase.execute()).rejects.toThrow('Invalid email format');
    });
  });
});
