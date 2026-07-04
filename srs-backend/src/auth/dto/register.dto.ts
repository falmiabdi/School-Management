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
  fullname!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-zA-Z0-9_]+$/)
  username!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^.{8,}$/)
  password!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsEnum(['student', 'teacher', 'director'])
  @IsNotEmpty()
  role!: 'student' | 'teacher' | 'director';

  @ValidateIf((o) => o.role === 'student')
  @IsOptional()
  @IsString()
  phone?: string;

  @ValidateIf((o) => o.role === 'student')
  @IsOptional()
  @IsString()
  stream?: string;

  @ValidateIf((o) => o.role === 'student')
  @IsOptional()
  @IsString()
  grade?: string;

  @ValidateIf((o) => o.role === 'student')
  @IsOptional()
  @IsString()
  class?: string;

  @ValidateIf((o) => o.role === 'teacher')
  @IsOptional()
  @IsString()
  subjectCode?: string;

  @ValidateIf((o) => o.role === 'teacher')
  @IsOptional()
  @IsString()
  classes?: string;

  @ValidateIf((o) => o.role === 'teacher')
  @IsOptional()
  @IsString()
  background?: string;

  @IsOptional()
  @IsString()
  photo?: string;
}
