import {
  Controller, Get, Post, Body, Param, Req, UseGuards, UseInterceptors,
  UploadedFile, UnauthorizedException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { VotesService } from './votes.service';
import { CreateVoteDto } from './dto/create-vote.dto';
import { JwtAuthGuard } from '../auth/strategies/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('votes')
export class VotesController {
  constructor(private readonly votesService: VotesService) {}

  @Post()
  @UseInterceptors(FileInterceptor('proofPhoto'))
  async castVote(
    @Body() dto: CreateVoteDto,
    @Req() req,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const ip = req.ip || req.connection?.remoteAddress;
    const buffer = file ? file.buffer : undefined;
    return this.votesService.castVote(dto, ip, buffer);
  }

  @Get('candidate/:candidateId')
  findByCandidate(@Param('candidateId') candidateId: string) {
    return this.votesService.findByCandidate(candidateId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('event/:eventId')
  findByEvent(@Param('eventId') eventId: string) {
    return this.votesService.findByEvent(eventId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get('stats/:eventId')
  getStats(@Param('eventId') eventId: string) {
    return this.votesService.getStats(eventId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.votesService.findAll();
  }
}
