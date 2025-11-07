import { DateTime } from 'luxon';

export const formatDateTime = (iso: string) => {
  return DateTime.fromISO(iso).setZone('Africa/Cairo').toFormat('DDD • t');
};

export const formatTimeRange = (startIso: string, endIso: string) => {
  const start = DateTime.fromISO(startIso).setZone('Africa/Cairo');
  const end = DateTime.fromISO(endIso).setZone('Africa/Cairo');
  if (!start.isValid || !end.isValid) {
    return `${startIso} - ${endIso}`;
  }
  return `${start.toFormat('t')} - ${end.toFormat('t')}`;
};

export const toDateInputValue = (date: DateTime = DateTime.now().setZone('Africa/Cairo')) =>
  date.toFormat('yyyy-LL-dd');

