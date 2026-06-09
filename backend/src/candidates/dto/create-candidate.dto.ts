import { IsString, IsEnum, IsInt, IsOptional, Min, IsUUID } from 'class-validator';
import { Gender } from '../entities/candidate.entity';

export class CreateCandidateDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEnum(Gender)
  gender: Gender;

  @IsInt()
  @Min(16)
  age: number;

  @IsString()
  filiere: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  photo?: string;

  @IsUUID()
  eventId: string;
}
