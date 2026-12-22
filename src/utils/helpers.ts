import { HomeworkItem, PortalState } from '../types';
import { createInitialState, DEFAULT_GAMES } from '../data/seedData';

const STORAGE_KEY = 'ibrahim_zorlu_portal_v1';
const ADMIN_SESSION_KEY = 'ibrahim_zorlu_admin_session_v1';
const LAST_QUOTE_KEY = 'ibrahim_zorlu_last_quote_idx_v1';
const SEED_GAMES_MIGRATION_KEY = 'ibrahim_zorlu_seed_ondalik_game_v1';

export function loadPortalState(): PortalState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    const fallback = createInitialState();
    let games = Array.isArray(parsed.games) ? parsed.games : fallback.games;
    try {
      const migrated = window.localStorage.getItem(SEED_GAMES_MIGRATION_KEY);
      if (!migrated) {
        const defaultGame = DEFAULT_GAMES[0];
        const exists = games.some(
          (g) => g.url === defaultGame.url || g.id === defaultGame.id
        );
        if (!exists) {
          games = [defaultGame, ...games];
        }
        window.localStorage.setItem(SEED_GAMES_MIGRATION_KEY, 'done');
      }
    } catch {
      // ignore storage errors
    }

    return {
      students: Array.isArray(parsed.students) ? parsed.students : fallback.students,
      tracking: parsed.tracking && parsed.tracking.attendance && parsed.tracking.homework
        ? parsed.tracking
        : fallback.tracking,
      games,
      homeworks: Array.isArray(parsed.homeworks) ? parsed.homeworks : fallback.homeworks,
      lessonPlans: Array.isArray(parsed.lessonPlans) ? parsed.lessonPlans : fallback.lessonPlans,
      resources: Array.isArray(parsed.resources) ? parsed.resources : fallback.resources,
      speakingStudents:
        Array.isArray(parsed.speakingStudents) && parsed.speakingStudents.length > 0
          ? parsed.speakingStudents
          : fallback.speakingStudents,
      activeWeek: typeof parsed.activeWeek === 'string' && parsed.activeWeek
        ? parsed.activeWeek
        : fallback.activeWeek,
      weekLabels: Array.isArray(parsed.weekLabels) && parsed.weekLabels.length > 0
        ? parsed.weekLabels
        : fallback.weekLabels,
    };
  } catch {
    return createInitialState();
  }
}

export function savePortalState(state: PortalState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function loadAdminSession(): boolean {
  try {
    return window.localStorage.getItem(ADMIN_SESSION_KEY) === 'active';
  } catch {
    return false;
  }
}

export function saveAdminSession(isAdmin: boolean): void {
  try {
    if (isAdmin) {
      window.localStorage.setItem(ADMIN_SESSION_KEY, 'active');
    } else {
      window.localStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getNextRandomQuoteIndex(total: number, currentIndex?: number): number {
  if (total <= 1) return 0;
  let lastIdx = -1;
  try {
    const saved = window.localStorage.getItem(LAST_QUOTE_KEY);
    if (saved !== null) lastIdx = Number(saved);
  } catch {
    lastIdx = -1;
  }
  const avoid = currentIndex !== undefined ? currentIndex : lastIdx;
  let next = Math.floor(Math.random() * total);
  if (next === avoid) {
    next = (next + 1 + Math.floor(Math.random() * (total - 1))) % total;
  }
  try {
    window.localStorage.setItem(LAST_QUOTE_KEY, String(next));
  } catch {
    // ignore
  }
  return next;
}

export function sanitizeExternalUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function buildGoogleCalendarUrl(hw: HomeworkItem): string {
  const [yearStr, monthStr, dayStr] = (hw.dueDate || '').split('-');
  const [hourStr, minStr] = (hw.dueTime || '09:00').split(':');

  const y = Number(yearStr) || new Date().getFullYear();
  const m = (Number(monthStr) || 1) - 1;
  const d = Number(dayStr) || 1;
  const h = Number(hourStr) || 9;
  const min = Number(minStr) || 0;

  const start = new Date(y, m, d, h, min, 0);
  const end = new Date(start.getTime() + 60 * 60 * 1000);

  const fmt = (date: Date) => {
    const yy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const mi = String(date.getMinutes()).padStart(2, '0');
    return `${yy}${mm}${dd}T${hh}${mi}00`;
  };

  const title = `${hw.subject} Ödevi: ${hw.title}`;
  const details = `${hw.description}\n\nHafta: ${hw.weekLabel}\nKaynak: İbrahim ZORLU Eğitim Portalı`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${fmt(start)}/${fmt(end)}`,
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function formatTurkishDate(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  }).format(date);
}

export function formatShortTurkishDate(isoStr: string): string {
  const date = new Date(isoStr);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function maskLastName(fullName: string): { firstName: string; lastInitial: string; displayName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: 'Öğrenci', lastInitial: 'A***', displayName: 'Öğrenci A***' };
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastInitial: '', displayName: parts[0] };
  }
  const last = parts[parts.length - 1];
  const firstName = parts.slice(0, -1).join(' ');
  const initial = last.charAt(0).toLocaleUpperCase('tr-TR');
  const lastInitial = last.includes('*') ? last : `${initial}***`;
  return { firstName, lastInitial, displayName: `${firstName} ${lastInitial}` };
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
