import { DomainValidationException } from '../exceptions/domain-validation.exception';

export class Phone {
  readonly value: string;

  constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (value.trim() === '') {
      throw new DomainValidationException('Phone is required');
    }
  }

  equals(other: Phone): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
