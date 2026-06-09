import {
  Injectable, NotFoundException, ConflictException, ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vote } from './entities/vote.entity';
import { CreateVoteDto } from './dto/create-vote.dto';
import { CandidatesService } from '../candidates/candidates.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class VotesService {
  constructor(
    @InjectRepository(Vote)
    private votesRepository: Repository<Vote>,
    private candidatesService: CandidatesService,
    private cloudinaryService: CloudinaryService,
  ) {}

  async castVote(dto: CreateVoteDto, ip: string, photoBuffer?: Buffer): Promise<Vote> {
    const candidate = await this.candidatesService.findById(dto.candidateId);
    if (!candidate) throw new NotFoundException('Candidate not found');
    if (!candidate.event.isActive) throw new ForbiddenException('Event is not active');

    // Anti-fraud Level 1: One device = one vote
    if (dto.voterDeviceId) {
      const existingDeviceVote = await this.votesRepository.findOne({
        where: { voterDeviceId: dto.voterDeviceId, candidateId: dto.candidateId },
      });
      if (existingDeviceVote) {
        throw new ConflictException('You have already voted for this candidate');
      }
    }

    // Anti-fraud Level 2: IP tracking
    if (ip) {
      const recentIpVote = await this.votesRepository.findOne({
        where: { voterIp: ip },
        order: { createdAt: 'DESC' },
      });
      if (recentIpVote) {
        const timeDiff = Date.now() - recentIpVote.createdAt.getTime();
        if (timeDiff < 30000) {
          throw new ConflictException('Please wait before voting again');
        }
      }
    }

    let proofPhoto: string | undefined;
    if (photoBuffer) {
      const upload = await this.cloudinaryService.uploadImage(photoBuffer, 'vote-proofs');
      proofPhoto = upload.secure_url;
    }

    const vote = this.votesRepository.create({
      candidateId: dto.candidateId,
      voterId: dto.voterId || undefined,
      voterDeviceId: dto.voterDeviceId,
      voterIp: ip,
      proofPhoto,
      hasPhoto: !!proofPhoto,
    });

    const saved = await this.votesRepository.save(vote);

    // Update vote count on candidate
    candidate.voteCount += 1;
    await this.candidatesService.update(candidate.id, { voteCount: candidate.voteCount } as any);

    return saved;
  }

  async findByCandidate(candidateId: string): Promise<Vote[]> {
    return this.votesRepository.find({
      where: { candidateId },
      order: { createdAt: 'DESC' },
    });
  }

  async findByEvent(eventId: string): Promise<Vote[]> {
    const candidates = await this.candidatesService.findByEvent(eventId);
    const candidateIds = candidates.map((c) => c.id);
    return this.votesRepository.find({
      where: candidateIds.map((id) => ({ candidateId: id })),
      order: { createdAt: 'DESC' },
    });
  }

  async getStats(eventId: string): Promise<any> {
    const candidates = await this.candidatesService.findByEvent(eventId);
    const votes = await this.findByEvent(eventId);

    const totalVotes = votes.length;
    const totalCandidates = candidates.length;
    const withPhoto = votes.filter((v) => v.hasPhoto).length;

    return {
      totalVotes,
      totalCandidates,
      votesWithPhoto: withPhoto,
      votesWithoutPhoto: totalVotes - withPhoto,
    };
  }

  async findAll(): Promise<Vote[]> {
    return this.votesRepository.find({
      relations: ['candidate', 'voter'],
      order: { createdAt: 'DESC' },
    });
  }
}
