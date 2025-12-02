import { DomainValidationException } from '../exceptions/domain-validation.exception';

export class City {
  private static readonly VALID_CITIES = [
    'Ciudad de México',
    'Guadalajara',
    'Monterrey',
  ];

  readonly value: string;

  constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (!City.VALID_CITIES.includes(value)) {
      throw new DomainValidationException(
        `Invalid city. Must be one of: ${City.VALID_CITIES.join(', ')}`,
      );
    }
  }

  equals(other: City): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }

  static validCities(): string[] {
    return [...City.VALID_CITIES];
  }
}
