import { DomainValidationException } from '../exceptions/domain-validation.exception';

export class PostalCode {
  readonly value: string;

  constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (value.trim() === '') {
      throw new DomainValidationException('Postal code is required');
    }
  }

  equals(other: PostalCode): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
