import { apiClient, withAuth } from './client';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  timezone?: string;
}

export interface Space {
  id: string;
  name: string;
  description?: string;
  slotDurationMinutes: number;
  bufferMinutes: number;
}

export interface Slot {
  start: string;
  end: string;
  isBooked: boolean;
}

export const getTenants = async () => {
  const { data } = await apiClient.get<{ data: Tenant[] }>('/tenants');
  return data.data;
};

export const getTenantSpaces = async (slug: string) => {
  const { data } = await apiClient.get<{ data: Space[] }>(`/tenants/${slug}/spaces`);
  return data.data;
};

export const getPublicSlots = async (slug: string, spaceId: string, date: string) => {
  const { data } = await apiClient.get<{ data: { space: Space; date: string; slots: Slot[] } }>(
    `/tenants/${slug}/spaces/${spaceId}/slots`,
    { params: { date } },
  );
  return data.data;
};

export const getPrivateSlots = async (spaceId: string, date: string, authorizationHeader?: string) => {
  const { data } = await apiClient.get<{ data: { space: Space; date: string; slots: Slot[] } }>(
    `/spaces/${spaceId}/slots`,
    {
      params: { date },
      ...withAuth(authorizationHeader),
    },
  );
  return data.data;
};

