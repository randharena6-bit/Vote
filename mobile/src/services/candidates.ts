import api from './api';

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  gender: 'male' | 'female';
  age: number;
  filiere: string;
  description?: string;
  photo: string;
  candidateNumber: string;
  qrCode?: string;
  eventId: string;
  userId: string;
  voteCount: number;
  createdAt: string;
}

export interface Ranking {
  king: Candidate[];
  queen: Candidate[];
}

export const candidatesService = {
  async getByEvent(eventId: string): Promise<Candidate[]> {
    const res = await api.get(`/candidates/event/${eventId}`);
    return res.data;
  },

  async getById(id: string): Promise<Candidate> {
    const res = await api.get(`/candidates/${id}`);
    return res.data;
  },

  async getRanking(eventId: string): Promise<Ranking> {
    const res = await api.get(`/candidates/ranking/${eventId}`);
    return res.data;
  },

  async create(formData: FormData): Promise<Candidate> {
    const res = await api.post('/candidates', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
};
