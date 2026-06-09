import api from './api';

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  logo?: string;
  description?: string;
  isActive: boolean;
  isFinished: boolean;
  createdById: string;
  createdAt: string;
  candidates?: any[];
}

export const eventsService = {
  async getAll(): Promise<Event[]> {
    const res = await api.get('/events');
    return res.data;
  },

  async getActive(): Promise<Event[]> {
    const res = await api.get('/events/active');
    return res.data;
  },

  async getById(id: string): Promise<Event> {
    const res = await api.get(`/events/${id}`);
    return res.data;
  },

  async create(data: {
    name: string;
    date: string;
    location: string;
    description?: string;
  }): Promise<Event> {
    const res = await api.post('/events', data);
    return res.data;
  },
};
