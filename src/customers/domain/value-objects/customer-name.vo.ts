import { DomainValidationException } from '../exceptions/domain-validation.exception';

export class CustomerName {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 50;

  readonly value: string;

  constructor(
    value: string,
    private readonly fieldName: string = 'Name',
  ) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (value.trim() === '') {
      throw new DomainValidationException(`${this.fieldName} is required`);
    }
    if (value.length < CustomerName.MIN_LENGTH) {
      throw new DomainValidationException(
        `${this.fieldName} must be at least ${CustomerName.MIN_LENGTH} characters`,
      );
    }
    if (value.length > CustomerName.MAX_LENGTH) {
      throw new DomainValidationException(
        `${this.fieldName} must not exceed ${CustomerName.MAX_LENGTH} characters`,
      );
    }
  }

  equals(other: CustomerName): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
