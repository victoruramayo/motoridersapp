import { OrderBy } from './order-by';
import { OrderType } from './order-type';

export class Order {
  constructor(
    public readonly orderBy: OrderBy,
    public readonly orderType: OrderType,
  ) {}

  static fromValues(orderBy?: string, orderType?: string): Order | null {
    if (!orderBy) {
      return null;
    }

    return new Order(
      OrderBy.fromValue(orderBy),
      orderType === OrderType.DESC ? OrderType.DESC : OrderType.ASC,
    );
  }

  static none(): Order | null {
    return null;
  }
}
