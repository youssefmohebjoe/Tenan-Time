import { apiClient, withAuth } from './client';

export interface Booking {
  _id: string;
  tenantId: string;
  spaceId: {
    _id: string;
    name: string;
    description?: string;
  };
  userId: {
    _id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
  start: string;
  end: string;
  status: string;
}

export const createBooking = async (
  payload: { spaceId: string; start: string },
  authorizationHeader: string,
) => {
  const { data } = await apiClient.post<{ data: Booking }>(
    '/bookings',
    payload,
    withAuth(authorizationHeader),
  );
  return data.data;
};

export const getMyBookings = async (authorizationHeader: string) => {
  const { data } = await apiClient.get<{ data: Booking[] }>(
    '/bookings/me',
    withAuth(authorizationHeader),
  );
  return data.data;
};

export const getTenantBookings = async (authorizationHeader: string) => {
  const { data } = await apiClient.get<{ data: Booking[] }>(
    '/bookings',
    withAuth(authorizationHeader),
  );
  return data.data;
};

export const cancelBooking = async (bookingId: string, authorizationHeader: string) => {
  const { data } = await apiClient.patch<{ data: Booking }>(
    `/bookings/${bookingId}/cancel`,
    undefined,
    withAuth(authorizationHeader),
  );
  return data.data;
};

