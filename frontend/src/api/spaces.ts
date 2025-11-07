import { apiClient, withAuth } from './client';
import type { Space } from './tenants';

export interface CreateSpacePayload {
  name: string;
  description?: string;
  slotDurationMinutes?: number;
  bufferMinutes?: number;
}

export interface AvailabilityRule {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isActive: boolean;
}

export const listAdminSpaces = async (authorizationHeader: string) => {
  const { data } = await apiClient.get<{ data: Space[] }>('/spaces', withAuth(authorizationHeader));
  return data.data;
};

export const createSpace = async (payload: CreateSpacePayload, authorizationHeader: string) => {
  const { data } = await apiClient.post<{ data: Space }>(
    '/spaces',
    payload,
    withAuth(authorizationHeader),
  );
  return data.data;
};

export const getAvailability = async (spaceId: string, authorizationHeader: string) => {
  const { data } = await apiClient.get<{ data: AvailabilityRule[] }>(
    `/spaces/${spaceId}/availability`,
    withAuth(authorizationHeader),
  );
  return data.data;
};

export const updateAvailability = async (
  spaceId: string,
  rules: AvailabilityRule[],
  authorizationHeader: string,
) => {
  const { data } = await apiClient.put<{ data: AvailabilityRule[] }>(
    `/spaces/${spaceId}/availability`,
    { rules },
    withAuth(authorizationHeader),
  );
  return data.data;
};

