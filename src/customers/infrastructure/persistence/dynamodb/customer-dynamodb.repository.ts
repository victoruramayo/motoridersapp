import { Injectable } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  ScanCommand,
  QueryCommand,
  PutCommand,
  GetCommand,
  DeleteCommand,
} from '@aws-sdk/lib-dynamodb';
import { CustomerRepository } from '../../../domain/repositories/customer.repository.interface';
import { Customer } from '../../../domain/entities/customer.entity';
import { Criteria } from '../../../../common/domain/criteria/criteria';
import { OrderType } from '../../../../common/domain/criteria/order-type';

@Injectable()
export class CustomerDynamoDBRepository implements CustomerRepository {
  private readonly docClient: DynamoDBDocumentClient;
  private readonly tableName = 'customers';

  constructor() {
    const isOffline = process.env.IS_OFFLINE === 'true';

    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'us-east-1',
      endpoint: isOffline
        ? process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000'
        : undefined,
      credentials: isOffline
        ? {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'DEFAULTACCESSKEY',
            secretAccessKey:
              process.env.AWS_SECRET_ACCESS_KEY || 'DEFAULTSECRETKEY',
          }
        : undefined,
    });

    this.docClient = DynamoDBDocumentClient.from(client, {
      marshallOptions: { removeUndefinedValues: true },
    });
  }

  async findAll(criteria?: Criteria): Promise<Customer[]> {
    if (this.shouldUseGSI(criteria)) {
      return this.findAllByCredit(criteria!);
    }

    return this.scanAll();
  }

  private shouldUseGSI(criteria?: Criteria): boolean {
    return (
      criteria?.hasOrder() === true &&
      criteria.order?.orderBy.value === 'hasAvailableCredit'
    );
  }

  private async findAllByCredit(criteria: Criteria): Promise<Customer[]> {
    const result = await this.docClient.send(
      new QueryCommand({
        TableName: this.tableName,
        IndexName: 'CustomersByCreditIndex',
        KeyConditionExpression: 'creditStatus = :status',
        ExpressionAttributeValues: {
          ':status': 'CREDIT_STATUS',
        },
        ScanIndexForward: criteria.order!.orderType === OrderType.ASC,
      }),
    );

    return this.mapToCustomers(result.Items);
  }

  private async scanAll(): Promise<Customer[]> {
    const result = await this.docClient.send(
      new ScanCommand({
        TableName: this.tableName,
      }),
    );

    return this.mapToCustomers(result.Items);
  }

  private mapToCustomers(items?: any[]): Customer[] {
    return (items || []).map((item) => Customer.fromPrimitives(item));
  }

  async findById(id: string): Promise<Customer | null> {
    const result = await this.docClient.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { id },
      }),
    );

    if (!result.Item) {
      return null;
    }

    return Customer.fromPrimitives(result.Item);
  }

  async save(customer: Customer): Promise<Customer> {
    const primitives = customer.toPrimitives();
    const creditValue = primitives.hasAvailableCredit ? 1 : 0;

    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: {
          ...primitives,
          creditStatus: 'CREDIT_STATUS',
          hasAvailableCreditByCustomer: `${creditValue}_${primitives.id}`,
        },
      }),
    );

    return customer;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.docClient.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
        ReturnValues: 'ALL_OLD',
      }),
    );

    return !!result.Attributes;
  }
}
