import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { Candidate } from './entities/candidate.entity';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { UpdateCandidateDto } from './dto/update-candidate.dto';
import { EventsService } from '../events/events.service';
import { QRCodeService } from '../qrcode/qrcode.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class CandidatesService {
  constructor(
    @InjectRepository(Candidate)
    private candidatesRepository: Repository<Candidate>,
    private eventsService: EventsService,
    private qrCodeService: QRCodeService,
    private cloudinaryService: CloudinaryService,
  ) {}

  async create(dto: CreateCandidateDto, userId: string, photoBuffer?: Buffer): Promise<Candidate> {
    await this.eventsService.findById(dto.eventId);

    const candidateNumber = `CAND-${uuid().slice(0, 8).toUpperCase()}`;

    let photoUrl = dto.photo;
    if (photoBuffer) {
      const upload = await this.cloudinaryService.uploadImage(photoBuffer, 'candidates');
      photoUrl = upload.secure_url;
    }

    const candidate = this.candidatesRepository.create({
      ...dto,
      candidateNumber,
      photo: photoUrl,
      userId,
    });

    const saved = await this.candidatesRepository.save(candidate);

    const qrData = JSON.stringify({ candidateId: saved.id, eventId: saved.eventId });
    const qrCodeDataUrl = await this.qrCodeService.generateQRCode(qrData);

    saved.qrCode = qrCodeDataUrl;
    return this.candidatesRepository.save(saved);
  }

  async findByEvent(eventId: string): Promise<Candidate[]> {
    return this.candidatesRepository.find({
      where: { eventId },
      order: { voteCount: 'DESC' },
    });
  }

  async findById(id: string): Promise<Candidate> {
    const candidate = await this.candidatesRepository.findOne({
      where: { id },
      relations: ['event', 'user'],
    });
    if (!candidate) throw new NotFoundException('Candidate not found');
    return candidate;
  }

  async update(id: string, dto: UpdateCandidateDto): Promise<Candidate> {
    const candidate = await this.findById(id);
    Object.assign(candidate, dto);
    return this.candidatesRepository.save(candidate);
  }

  async updatePhoto(id: string, photoBuffer: Buffer): Promise<Candidate> {
    const candidate = await this.findById(id);
    const upload = await this.cloudinaryService.uploadImage(photoBuffer, 'candidates');
    candidate.photo = upload.secure_url;
    return this.candidatesRepository.save(candidate);
  }

  async remove(id: string): Promise<void> {
    const candidate = await this.findById(id);
    await this.candidatesRepository.remove(candidate);
  }

  async getRanking(eventId: string): Promise<{ king: Candidate[]; queen: Candidate[] }> {
    const candidates = await this.candidatesRepository.find({
      where: { eventId },
      order: { voteCount: 'DESC' },
    });

    const king = candidates.filter((c) => c.gender === 'male').slice(0, 3);
    const queen = candidates.filter((c) => c.gender === 'female').slice(0, 3);

    return { king, queen };
  }
}
