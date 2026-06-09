import { IsString, IsUUID, IsOptional } from 'class-validator';

export class CreateVoteDto {
  @IsUUID()
  candidateId: string;

  @IsOptional()
  @IsString()
  voterId?: string;

  @IsOptional()
  @IsString()
  voterDeviceId?: string;
}
