import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/en';

dayjs.extend(relativeTime);
dayjs.locale('en');

export function formatDate(date) {
  if (!date) return '—';
  return dayjs(date).format('MMM D, YYYY');
}

export function formatDateTime(date) {
  if (!date) return '—';
  return dayjs(date).format('MMM D, YYYY · h:mm A');
}

export function formatShortDate(date) {
  if (!date) return '—';
  return dayjs(date).format('MMM D');
}

export function formatRelative(date) {
  if (!date) return '—';
  return dayjs(date).fromNow();
}

export function getCurrentDate() {
  return dayjs().format('dddd, MMMM D, YYYY');
}

export default dayjs;
