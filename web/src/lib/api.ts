import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

export type ScheduledPost = {
  id: string;
  userId: string;
  platform: 'FACEBOOK' | 'TWITTER' | 'LINKEDIN';
  scheduledFor: string;
  status: 'PENDING' | 'QUEUED' | 'PUBLISHED' | 'FAILED' | 'CANCELLED';
  contentText: string;
  imageUrl?: string | null;
};

export async function getMe() {
  try {
    const res = await api.get('/auth/me');
    return res.data;
  } catch {
    return null;
  }
}

export async function listPosts(userId: string) {
  const res = await api.get<ScheduledPost[]>('/api/posts', { params: { userId } });
  return res.data;
}

export async function createPost(data: { userId: string; platform: string; scheduledFor: string; contentText: string; imageUrl?: string | null }) {
  const res = await api.post<ScheduledPost>('/api/posts', data);
  return res.data;
}

export async function updatePost(id: string, data: Partial<Omit<ScheduledPost, 'id' | 'userId'>>) {
  const res = await api.put<ScheduledPost>(`/api/posts/${id}`, data);
  return res.data;
}

export async function deletePost(id: string) {
  const res = await api.delete(`/api/posts/${id}`);
  return res.data;
}
