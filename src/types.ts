export type SectionId =
  | 'overview'
  | 'tracking'
  | 'homework'
  | 'plans'
  | 'games'
  | 'resources'
  | 'picker'
  | 'admin';

export type DayKey = 'pazartesi' | 'sali' | 'carsamba' | 'persembe' | 'cuma';

export enum AttendanceStatus {
  Geldi = 'geldi',
  Gelmedi = 'gelmedi',
  Izinli = 'izinli',
  Gec = 'gec',
  Bos = 'bos',
}

export enum HomeworkStatus {
  Yapildi = 'yapildi',
  Eksik = 'eksik',
  Yapilmadi = 'yapilmadi',
  Bos = 'bos',
}

export interface StudentRecord {
  id: string;
  firstName: string;
  lastInitial: string; // e.g. "K***" to hide full surname
  number: number;
}

export interface WeeklyTrackingData {
  // weekKey -> studentId -> dayKey -> status
  attendance: Record<string, Record<string, Record<DayKey, AttendanceStatus>>>;
  homework: Record<string, Record<string, Record<DayKey, HomeworkStatus>>>;
}

export interface GameLink {
  id: string;
  title: string;
  url: string;
  description?: string;
  createdAt: string;
}

export interface HomeworkItem {
  id: string;
  title: string;
  subject: string;
  description: string;
  weekLabel: string;
  dueDate: string; // YYYY-MM-DD
  dueTime: string; // HH:mm
  createdAt: string;
}

export interface LessonPlanAttachment {
  name: string;
  type: string;
  size: number;
  dataUrl: string; // stored safely for small files or text preview
  textPreview?: string;
}

export interface LessonPlanItem {
  id: string;
  weekLabel: string;
  day: DayKey;
  subject: string;
  topic: string;
  outcome: string;
  durationMinutes: number;
  status: 'Planlandı' | 'İşlendi' | 'Ertelendi';
  notes?: string;
  attachment?: LessonPlanAttachment;
  createdAt: string;
}

export type ResourceCategory =
  | 'Duyuru'
  | 'Ders Notu'
  | 'Kaynak Bağlantısı'
  | 'Kitap Önerisi'
  | 'Çalışma Kağıdı';

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  content: string;
  url?: string;
  pinned?: boolean;
  createdAt: string;
}

export interface SpeakingStudent {
  id: string;
  displayName: string; // e.g. "Ali Y***"
  number: number;
  handRaised: boolean;
  spokenCount: number;
}

export interface QuoteItem {
  text: string;
  author: string;
  work: string;
}

export interface PortalState {
  students: StudentRecord[];
  tracking: WeeklyTrackingData;
  games: GameLink[];
  homeworks: HomeworkItem[];
  lessonPlans: LessonPlanItem[];
  resources: ResourceItem[];
  speakingStudents: SpeakingStudent[];
  activeWeek: string;
  weekLabels: string[];
}
