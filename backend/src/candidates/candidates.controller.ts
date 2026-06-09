import {
  Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CandidatesService } from './candidates.service';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { UpdateCandidateDto } from './dto/update-candidate.dto';
import { JwtAuthGuard } from '../auth/strategies/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  @UseInterceptors(FileInterceptor('photo'))
  async create(
    @Body() dto: CreateCandidateDto,
    @Req() req,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const buffer = file ? file.buffer : undefined;
    return this.candidatesService.create(dto, req.user.id, buffer);
  }

  @Get('event/:eventId')
  findByEvent(@Param('eventId') eventId: string) {
    return this.candidatesService.findByEvent(eventId);
  }

  @Get('ranking/:eventId')
  getRanking(@Param('eventId') eventId: string) {
    return this.candidatesService.getRanking(eventId);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.candidatesService.findById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateCandidateDto) {
    return this.candidatesService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/photo')
  @UseInterceptors(FileInterceptor('photo'))
  updatePhoto(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.candidatesService.updatePhoto(id, file.buffer);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.candidatesService.remove(id);
  }
}
