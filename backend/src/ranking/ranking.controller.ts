import { Controller, Get, Param } from '@nestjs/common';
import { RankingService } from './ranking.service';

@Controller('ranking')
export class RankingController {
  constructor(private readonly rankingService: RankingService) {}

  @Get(':eventId')
  getRanking(@Param('eventId') eventId: string) {
    return this.rankingService.getRanking(eventId);
  }

  @Get(':eventId/king')
  getTopKing(@Param('eventId') eventId: string) {
    return this.rankingService.getTopKing(eventId);
  }

  @Get(':eventId/queen')
  getTopQueen(@Param('eventId') eventId: string) {
    return this.rankingService.getTopQueen(eventId);
  }
}
