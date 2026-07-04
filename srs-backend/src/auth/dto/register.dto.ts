import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  Matches,
  ValidateIf,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  fullname: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-zA-Z0-9_]+$/)
  username: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^.{8,}$/)
  password: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsEnum(['student', 'teacher', 'director'])
  @IsNotEmpty()
  role: 'student' | 'teacher' | 'director';

  @ValidateIf((o) => o.role === 'student')
  @IsNotEmpty()
  @IsString()
  phone?: string;

  @ValidateIf((o) => o.role === 'student')
  @IsNotEmpty()
  @IsString()
  stream?: string;

  @ValidateIf((o) => o.role === 'student')
  @IsNotEmpty()
  @IsString()
  grade?: string;

  @ValidateIf((o) => o.role === 'student')
  @IsNotEmpty()
  @IsString()
  class?: string;

  @ValidateIf((o) => o.role === 'teacher')
  @IsNotEmpty()
  @IsString()
  subjectCode?: string;

  @ValidateIf((o) => o.role === 'teacher')
  @IsNotEmpty()
  @IsString()
  classes?: string;

  @ValidateIf((o) => o.role === 'teacher')
  @IsNotEmpty()
  @IsString()
  background?: string;

  @IsOptional()
  @IsString()
  photo?: string;
}
