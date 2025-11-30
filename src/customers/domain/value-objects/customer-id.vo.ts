import { randomUUID } from 'crypto';
import { validate as isValidUUID } from 'uuid';

export class CustomerId {
  readonly value: string;

  private constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (!isValidUUID(value)) {
      throw new Error('Invalid UUID format');
    }
  }

  static create(): CustomerId {
    return new CustomerId(randomUUID());
  }

  static fromString(value: string): CustomerId {
    return new CustomerId(value);
  }

  equals(other: CustomerId): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
