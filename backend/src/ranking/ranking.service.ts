import { Injectable } from '@nestjs/common';
import { CandidatesService } from '../candidates/candidates.service';

@Injectable()
export class RankingService {
  constructor(private candidatesService: CandidatesService) {}

  async getRanking(eventId: string) {
    return this.candidatesService.getRanking(eventId);
  }

  async getTopKing(eventId: string) {
    const { king } = await this.candidatesService.getRanking(eventId);
    return king;
  }

  async getTopQueen(eventId: string) {
    const { queen } = await this.candidatesService.getRanking(eventId);
    return queen;
  }
}
