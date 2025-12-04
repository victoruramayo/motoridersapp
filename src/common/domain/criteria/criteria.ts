import { Order } from './order';

export class Criteria {
  constructor(public readonly order: Order | null) {}

  static fromValues(orderBy?: string, orderType?: string): Criteria {
    return new Criteria(Order.fromValues(orderBy, orderType));
  }

  static none(): Criteria {
    return new Criteria(null);
  }

  hasOrder(): boolean {
    return this.order !== null;
  }
}
