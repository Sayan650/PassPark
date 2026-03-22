import { format } from 'date-fns';

export function formatTime(date) {
  return format(new Date(date), 'h:mm a');
}

export function formatDate(date) {
  return format(new Date(date), 'dd MMM yyyy');
}

export function formatDateTime(date) {
  return format(new Date(date), 'dd MMM yyyy, h:mm a');
}

export function formatVehicleNumber(text) {
  const cleaned = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  let formatted = '';
  for (let i = 0; i < cleaned.length && i < 10; i++) {
    if (i === 2 || i === 4) formatted += ' ';
    if (i === 6) formatted += ' ';
    formatted += cleaned[i];
  }
  return formatted;
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function getTimeAgo(date) {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return formatDate(date);
}
