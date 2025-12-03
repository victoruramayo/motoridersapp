import { Injectable } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  ScanCommand,
  PutCommand,
  GetCommand,
  DeleteCommand,
} from '@aws-sdk/lib-dynamodb';
import { CustomerRepository } from '../../../domain/repositories/customer.repository.interface';
import { Customer } from '../../../domain/entities/customer.entity';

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

  async findAll(): Promise<Customer[]> {
    const result = await this.docClient.send(
      new ScanCommand({
        TableName: this.tableName,
      }),
    );

    return (result.Items || []).map((item) => Customer.fromPrimitives(item));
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
    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: customer.toPrimitives(),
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
