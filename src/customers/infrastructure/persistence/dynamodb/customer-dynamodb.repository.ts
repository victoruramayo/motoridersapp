import { Injectable } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { CustomerRepository } from '../../../domain/repositories/customer.repository.interface';
import { Customer } from '../../../domain/entities/customer.entity';

@Injectable()
export class CustomerDynamoDBRepository implements CustomerRepository {
  private readonly docClient: DynamoDBDocumentClient;
  private readonly tableName = 'customers';

  constructor() {
    const client = new DynamoDBClient({
      region: 'us-east-1', // región válida aunque sea local
      endpoint: 'http://localhost:8000',
      credentials: {
        accessKeyId: 'DEFAULTACCESSKEY',
        secretAccessKey: 'DEFAULTSECRETKEY',
      },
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
}
