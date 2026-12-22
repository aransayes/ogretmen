import {
  AttendanceStatus,
  DayKey,
  HomeworkStatus,
  PortalState,
  StudentRecord,
  SpeakingStudent,
} from '../types';

export const DAY_LIST: { key: DayKey; label: string; short: string }[] = [
  { key: 'pazartesi', label: 'Pazartesi', short: 'Pzt' },
  { key: 'sali', label: 'Salı', short: 'Sal' },
  { key: 'carsamba', label: 'Çarşamba', short: 'Çar' },
  { key: 'persembe', label: 'Perşembe', short: 'Per' },
  { key: 'cuma', label: 'Cuma', short: 'Cum' },
];

export const INITIAL_WEEK_LABELS = [
  '1. Hafta',
  '2. Hafta',
  '3. Hafta',
  '4. Hafta',
  '5. Hafta',
  '6. Hafta',
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  { id: 'stu-1', firstName: 'Ayşe', lastInitial: 'K***', number: 101 },
  { id: 'stu-2', firstName: 'Mehmet', lastInitial: 'Y***', number: 102 },
  { id: 'stu-3', firstName: 'Zeynep', lastInitial: 'D***', number: 103 },
  { id: 'stu-4', firstName: 'Kerem', lastInitial: 'A***', number: 104 },
  { id: 'stu-5', firstName: 'Elif', lastInitial: 'Ç***', number: 105 },
  { id: 'stu-6', firstName: 'Yusuf', lastInitial: 'Ö***', number: 106 },
  { id: 'stu-7', firstName: 'Defne', lastInitial: 'Ş***', number: 107 },
  { id: 'stu-8', firstName: 'Arda', lastInitial: 'B***', number: 108 },
  { id: 'stu-9', firstName: 'Ece', lastInitial: 'T***', number: 109 },
  { id: 'stu-10', firstName: 'Eren', lastInitial: 'G***', number: 110 },
];

export const INITIAL_SPEAKING_STUDENTS: SpeakingStudent[] = [
  { id: 'spk-1', displayName: 'Ayşe K***', number: 1, handRaised: true, spokenCount: 1 },
  { id: 'spk-2', displayName: 'Mehmet Y***', number: 2, handRaised: false, spokenCount: 0 },
  { id: 'spk-3', displayName: 'Zeynep D***', number: 3, handRaised: true, spokenCount: 2 },
  { id: 'spk-4', displayName: 'Kerem A***', number: 4, handRaised: false, spokenCount: 1 },
  { id: 'spk-5', displayName: 'Elif Ç***', number: 5, handRaised: true, spokenCount: 0 },
  { id: 'spk-6', displayName: 'Yusuf Ö***', number: 6, handRaised: false, spokenCount: 0 },
  { id: 'spk-7', displayName: 'Defne Ş***', number: 7, handRaised: true, spokenCount: 1 },
  { id: 'spk-8', displayName: 'Arda B***', number: 8, handRaised: false, spokenCount: 0 },
  { id: 'spk-9', displayName: 'Ece T***', number: 9, handRaised: true, spokenCount: 0 },
  { id: 'spk-10', displayName: 'Eren G***', number: 10, handRaised: false, spokenCount: 1 },
  { id: 'spk-11', displayName: 'Nehir M***', number: 11, handRaised: true, spokenCount: 0 },
  { id: 'spk-12', displayName: 'Emir S***', number: 12, handRaised: false, spokenCount: 0 },
  { id: 'spk-13', displayName: 'Azra K***', number: 13, handRaised: false, spokenCount: 1 },
  { id: 'spk-14', displayName: 'Mert P***', number: 14, handRaised: true, spokenCount: 0 },
  { id: 'spk-15', displayName: 'Selin R***', number: 15, handRaised: false, spokenCount: 0 },
  { id: 'spk-16', displayName: 'Deniz H***', number: 16, handRaised: true, spokenCount: 1 },
  { id: 'spk-17', displayName: 'Berke U***', number: 17, handRaised: false, spokenCount: 0 },
  { id: 'spk-18', displayName: 'İpek V***', number: 18, handRaised: false, spokenCount: 0 },
  { id: 'spk-19', displayName: 'Kaan N***', number: 19, handRaised: true, spokenCount: 0 },
  { id: 'spk-20', displayName: 'Lina Z***', number: 20, handRaised: false, spokenCount: 1 },
];

function getEmptyWeekAttendance(): Record<string, Record<DayKey, AttendanceStatus>> {
  const out: Record<string, Record<DayKey, AttendanceStatus>> = {};
  for (const s of INITIAL_STUDENTS) {
    out[s.id] = {
      pazartesi: AttendanceStatus.Geldi,
      sali: AttendanceStatus.Geldi,
      carsamba: AttendanceStatus.Geldi,
      persembe: AttendanceStatus.Bos,
      cuma: AttendanceStatus.Bos,
    };
  }
  out['stu-3'].sali = AttendanceStatus.Izinli;
  out['stu-6'].carsamba = AttendanceStatus.Gec;
  out['stu-8'].pazartesi = AttendanceStatus.Gelmedi;
  return out;
}

function getEmptyWeekHomework(): Record<string, Record<DayKey, HomeworkStatus>> {
  const out: Record<string, Record<DayKey, HomeworkStatus>> = {};
  for (const s of INITIAL_STUDENTS) {
    out[s.id] = {
      pazartesi: HomeworkStatus.Yapildi,
      sali: HomeworkStatus.Yapildi,
      carsamba: HomeworkStatus.Bos,
      persembe: HomeworkStatus.Bos,
      cuma: HomeworkStatus.Bos,
    };
  }
  out['stu-2'].sali = HomeworkStatus.Eksik;
  out['stu-5'].pazartesi = HomeworkStatus.Eksik;
  out['stu-8'].pazartesi = HomeworkStatus.Yapilmadi;
  out['stu-9'].sali = HomeworkStatus.Yapilmadi;
  return out;
}

function formatOffsetDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const DEFAULT_GAMES = [
  {
    id: 'game-ondalik-sayilar',
    title: 'Ondalık Sayılar Oyunu',
    url: 'https://izorlu.my.canva.site/ondal-k-say-lar-oyunu',
    description: 'Ondalık sayıları eğlenerek pekiştirebileceğiniz etkileşimli sınıf oyunu.',
    createdAt: new Date().toISOString(),
  },
];

export function createInitialState(): PortalState {
  return {
    students: INITIAL_STUDENTS,
    tracking: {
      attendance: {
        '1. Hafta': getEmptyWeekAttendance(),
      },
      homework: {
        '1. Hafta': getEmptyWeekHomework(),
      },
    },
    games: [...DEFAULT_GAMES],
    homeworks: [
      {
        id: 'hw-1',
        title: 'Paragrafta Ana Düşünce Alıştırmaları',
        subject: 'Türkçe',
        description: 'Ders kitabındaki 42–45. sayfalardaki okuma parçalarını inceleyip ana düşünce sorularını deftere çözünüz.',
        weekLabel: '1. Hafta',
        dueDate: formatOffsetDate(2),
        dueTime: '09:00',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'hw-2',
        title: 'Haftalık Kitap Okuma ve Özet',
        subject: 'Okuma Saati',
        description: 'Seçtiğiniz öykü kitabından en az 30 sayfa okuyup 5 cümlelik özet ve beğendiğiniz bir alıntıyı yazınız.',
        weekLabel: '1. Hafta',
        dueDate: formatOffsetDate(4),
        dueTime: '17:00',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'hw-3',
        title: 'Kesirlerle Toplama ve Çıkarma Çalışma Kâğıdı',
        subject: 'Matematik',
        description: 'Sınıfta dağıtılan çalışma kâğıdındaki 1–12 numaralı problemleri işlem adımlarıyla tamamlayınız.',
        weekLabel: '1. Hafta',
        dueDate: formatOffsetDate(5),
        dueTime: '08:30',
        createdAt: new Date().toISOString(),
      },
    ],
    lessonPlans: [
      {
        id: 'lp-1',
        weekLabel: '1. Hafta',
        day: 'pazartesi',
        subject: 'Türkçe',
        topic: 'Metinde Ana Fikir ve Yardımcı Fikir',
        outcome: 'Okuduğu metnin ana fikrini ve yardımcı fikirlerini belirler.',
        durationMinutes: 40,
        status: 'İşlendi',
        notes: 'Tahta üzerinde örnek paragraflar birlikte incelendi.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'lp-2',
        weekLabel: '1. Hafta',
        day: 'sali',
        subject: 'Matematik',
        topic: 'Paydaları Eşit Kesirlerle İşlemler',
        outcome: 'Paydaları eşit kesirlerde toplama ve çıkarma yapar.',
        durationMinutes: 80,
        status: 'İşlendi',
        notes: 'Görsel kesir şeritleriyle grup etkinliği yapıldı.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'lp-3',
        weekLabel: '1. Hafta',
        day: 'carsamba',
        subject: 'Sosyal Bilgiler',
        topic: 'Kültürel Mirasımız ve Sözlü Edebiyat',
        outcome: 'Millî kültür unsurlarının toplumsal birlik açısından önemini açıklar.',
        durationMinutes: 40,
        status: 'Planlandı',
        notes: 'Öğrencilerden aile büyüklerinden duydukları bir deyim getirmeleri istendi.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'lp-4',
        weekLabel: '1. Hafta',
        day: 'persembe',
        subject: 'Fen Bilimleri',
        topic: 'Kuvvetin Ölçülmesi ve Dinamometre',
        outcome: 'Kuvvetin büyüklüğünü dinamometre ile ölçer.',
        durationMinutes: 80,
        status: 'Planlandı',
        notes: 'Sınıf içi ölçüm deneyi yapılacak.',
        createdAt: new Date().toISOString(),
      },
    ],
    resources: [
      {
        id: 'res-1',
        title: 'Hoş Geldiniz — Sınıf Portalı Kullanım Rehberi',
        category: 'Duyuru',
        content:
          'Sevgili öğrenciler, bu portal üzerinden haftalık ödevlerinizi, ders planlarımızı, sınıf içi oyun bağlantılarını ve paylaştığım kaynakları takip edebilirsiniz. Ödevlerin yanındaki "Google Takvime Ekle" bağlantısına tıklayarak kendi takviminize hatırlatma ekleyebilirsiniz.',
        pinned: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'res-2',
        title: 'Türk Dil Kurumu Güncel Sözlük',
        category: 'Kaynak Bağlantısı',
        content: 'Yazım kuralları, noktalama işaretleri ve sözcük anlamları için resmî başvuru kaynağı.',
        url: 'https://sozluk.gov.tr',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'res-3',
        title: 'Bu Ayın Kitap Önerisi: Küçük Prens',
        category: 'Kitap Önerisi',
        content:
          'Okuma saatimizde birlikte değerlendireceğimiz klasik eser. Sevgi, sorumluluk ve arkadaşlık üzerine notlar almayı unutmayınız.',
        createdAt: new Date().toISOString(),
      },
    ],
    speakingStudents: INITIAL_SPEAKING_STUDENTS,
    activeWeek: '1. Hafta',
    weekLabels: INITIAL_WEEK_LABELS,
  };
}
