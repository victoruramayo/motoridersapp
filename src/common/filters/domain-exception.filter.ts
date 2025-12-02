import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  // Ya no necesitas importar BadRequestException aquí si no la vas a manejar
} from '@nestjs/common';
import { Response } from 'express';
import { DomainValidationException } from '../../customers/domain/exceptions/domain-validation.exception';

@Catch(DomainValidationException)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainValidationException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    return response.status(HttpStatus.BAD_REQUEST).json({
      statusCode: HttpStatus.BAD_REQUEST,
      message: exception.message,
      error: 'Domain Validation Error',
    });
  }
}
