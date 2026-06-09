import api from './api';
import * as Device from 'expo-device';

export const votesService = {
  async castVote(
    candidateId: string,
    proofPhoto?: string,
  ): Promise<any> {
    const formData = new FormData();
    formData.append('candidateId', candidateId);

    const deviceId = Device.deviceName || 'unknown-device';
    formData.append('voterDeviceId', deviceId);

    if (proofPhoto) {
      const filename = proofPhoto.split('/').pop() || 'photo.jpg';
      const ext = filename.split('.').pop() || 'jpg';
      formData.append('proofPhoto', {
        uri: proofPhoto,
        name: filename,
        type: `image/${ext}`,
      } as any);
    }

    const res = await api.post('/votes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },

  async getByCandidate(candidateId: string): Promise<any[]> {
    const res = await api.get(`/votes/candidate/${candidateId}`);
    return res.data;
  },

  async getStats(eventId: string): Promise<any> {
    const res = await api.get(`/votes/stats/${eventId}`);
    return res.data;
  },
};
