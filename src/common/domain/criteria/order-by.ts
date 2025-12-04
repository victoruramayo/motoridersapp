export class OrderBy {
  constructor(public readonly value: string) {}

  static fromValue(value: string): OrderBy {
    return new OrderBy(value);
  }
}
