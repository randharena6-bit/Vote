import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventsRepository: Repository<Event>,
  ) {}

  async create(dto: CreateEventDto, userId: string): Promise<Event> {
    const event = this.eventsRepository.create({ ...dto, createdById: userId });
    return this.eventsRepository.save(event);
  }

  async findAll(): Promise<Event[]> {
    return this.eventsRepository.find({
      relations: ['candidates'],
      order: { createdAt: 'DESC' },
    });
  }

  async findActive(): Promise<Event[]> {
    return this.eventsRepository.find({
      where: { isActive: true, isFinished: false },
      relations: ['candidates'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Event> {
    const event = await this.eventsRepository.findOne({
      where: { id },
      relations: ['candidates', 'createdBy'],
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async update(id: string, dto: UpdateEventDto, userId: string): Promise<Event> {
    const event = await this.findById(id);
    if (event.createdById !== userId) throw new ForbiddenException('Not authorized');
    Object.assign(event, dto);
    return this.eventsRepository.save(event);
  }

  async remove(id: string, userId: string): Promise<void> {
    const event = await this.findById(id);
    if (event.createdById !== userId) throw new ForbiddenException('Not authorized');
    await this.eventsRepository.remove(event);
  }

  async finish(id: string, userId: string): Promise<Event> {
    const event = await this.findById(id);
    if (event.createdById !== userId) throw new ForbiddenException('Not authorized');
    event.isFinished = true;
    event.isActive = false;
    return this.eventsRepository.save(event);
  }
}
