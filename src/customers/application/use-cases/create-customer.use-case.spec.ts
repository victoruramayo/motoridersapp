/* eslint-disable @typescript-eslint/unbound-method */
import { CreateCustomerUseCase } from './create-customer.use-case';
import { CustomerRepository } from '../../domain/repositories/customer.repository.interface';

describe('CreateCustomerUseCase', () => {
  let useCase: CreateCustomerUseCase;
  let mockRepository: jest.Mocked<CustomerRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      save: jest
        .fn()
        .mockImplementation((customer) => Promise.resolve(customer)),
      delete: jest.fn(),
    } as jest.Mocked<CustomerRepository>;

    useCase = new CreateCustomerUseCase(mockRepository);
  });

  describe('execute', () => {
    it('should create a customer with valid data', async () => {
      const command = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
        phone: '+525512345678',
        address: 'Av. Insurgentes Sur 1602',
        city: 'Ciudad de México',
        postalCode: '03940',
      };

      const result = await useCase.execute(command);

      expect(result).toBeDefined();
      expect(result.firstName.value).toBe('Juan');
      expect(result.lastName.value).toBe('Pérez');
      expect(result.city.value).toBe('Ciudad de México');
      expect(result.hasAvailableCredit).toBe(false);
      expect(mockRepository.save).toHaveBeenCalledTimes(1);
      expect(mockRepository.save).toHaveBeenCalledWith(result);
    });

    it('should throw error when city is not invalid', async () => {
      const command = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'invalid-email',
        phone: '+525512345678',
        address: 'Av. Insurgentes Sur 1602',
        city: 'Arkansas',
        postalCode: '03940',
      };

      await expect(useCase.execute(command)).rejects.toThrow(
        'Invalid email format',
      );
      expect(mockRepository.save).not.toHaveBeenCalled();
    });

    it('should throw error when firstName is empty', async () => {
      const command = {
        firstName: '',
        lastName: 'Pérez',
        email: 'juan@example.com',
        phone: '+525512345678',
        address: 'Av. Insurgentes Sur 1602',
        city: 'Ciudad de México',
        postalCode: '03940',
      };

      await expect(useCase.execute(command)).rejects.toThrow();
      expect(mockRepository.save).not.toHaveBeenCalled();
    });
  });
});
