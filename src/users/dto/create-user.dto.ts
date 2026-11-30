import {
  IsString,
  IsEmail,
  IsDateString,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateUserDto {

  @IsString()
  @Matches(/^\d+$/, {
    message: 'userId must contain only numbers',
  })
  userId: string;

  @IsString()
  @MinLength(2)
  userName: string;

  @IsDateString()
  dateOfBirth: string;

  @IsEmail()
  email: string;
}