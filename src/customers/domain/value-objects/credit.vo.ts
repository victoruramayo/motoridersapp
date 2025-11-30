export class Credit {
  readonly value: number;

  constructor(value: number) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: number): void {
    if (value < 0) {
      throw new Error('Available credit cannot be negative');
    }
  }

  add(amount: number): Credit {
    if (amount <= 0) {
      throw new Error('Credit amount to add must be positive');
    }
    return new Credit(this.value + amount);
  }

  equals(other: Credit): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value.toString();
  }

  static zero(): Credit {
    return new Credit(0);
  }
}