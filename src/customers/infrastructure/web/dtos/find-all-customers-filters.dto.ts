import { IsOptional, IsString, IsIn } from 'class-validator';

export class FindAllCustomersFiltersDto {
  @IsOptional()
  @IsString({ message: 'orderBy must be a string' })
  @IsIn(['hasAvailableCredit'], {
    message: 'orderBy must be one of: hasAvailableCredit',
  })
  orderBy?: string;

  @IsOptional()
  @IsString({ message: 'orderType must be a string' })
  @IsIn(['asc', 'desc'], {
    message: 'orderType must be either asc or desc',
  })
  orderType?: string;
}
