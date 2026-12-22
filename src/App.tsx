import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import {
  AttendanceStatus,
  DayKey,
  HomeworkItem,
  HomeworkStatus,
  LessonPlanItem,
  PortalState,
  ResourceItem,
  SectionId,
} from './types';
import { createInitialState } from './data/seedData';
import {
  loadAdminSession,
  loadPortalState,
  makeId,
  saveAdminSession,
  savePortalState,
} from './utils/helpers';
import { TurkishFlag } from './components/TurkishFlag';
import { LeftSidebar } from './components/LeftSidebar';
import { ClockWidget } from './components/ClockWidget';
import { QuoteWidget } from './components/QuoteWidget';
import { OverviewSection } from './components/OverviewSection';
import { WeeklyTrackingSection } from './components/WeeklyTrackingSection';
import { HomeworkSection } from './components/HomeworkSection';
import { LessonPlansSection } from './components/LessonPlansSection';
import { GamesSection } from './components/GamesSection';
import { ResourcesSection } from './components/ResourcesSection';
import { SpeakingPickerSection } from './components/SpeakingPickerSection';
import { AdminSection } from './components/AdminSection';

const VALID_SECTIONS: SectionId[] = [
  'overview',
  'tracking',
  'homework',
  'plans',
  'games',
  'resources',
  'picker',
  'admin',
];

const ATTENDANCE_CYCLE: AttendanceStatus[] = [
  AttendanceStatus.Geldi,
  AttendanceStatus.Gelmedi,
  AttendanceStatus.Izinli,
  AttendanceStatus.Gec,
  AttendanceStatus.Bos,
];

const HOMEWORK_CYCLE: HomeworkStatus[] = [
  HomeworkStatus.Yapildi,
  HomeworkStatus.Eksik,
  HomeworkStatus.Yapilmadi,
  HomeworkStatus.Bos,
];

function getInitialSectionFromHash(): SectionId {
  try {
    const hash = window.location.hash.replace(/^#\/?/, '').trim() as SectionId;
    return VALID_SECTIONS.includes(hash) ? hash : 'overview';
  } catch {
    return 'overview';
  }
}

export default function App() {
  const [state, setState] = useState<PortalState>(() => loadPortalState());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => loadAdminSession());
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    getInitialSectionFromHash()
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    savePortalState(state);
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(getInitialSectionFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (section: SectionId) => {
    setActiveSection(section);
    try {
      window.location.hash = section === 'overview' ? '' : `#${section}`;
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth handlers
  const handleLogin = (username: string, password: string): boolean => {
    if (username === 'burak' && password === '123456') {
      setIsAdmin(true);
      saveAdminSession(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAdmin(false);
    saveAdminSession(false);
  };

  // Games (left sidebar)
  const handleAddGame = (title: string, url: string, description: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      games: [
        ...prev.games,
        {
          id: makeId('game'),
          title,
          url,
          description: description || undefined,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  };

  const handleDeleteGame = (id: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      games: prev.games.filter((g) => g.id !== id),
    }));
  };

  // Tracking handlers
  const handleSelectWeek = (week: string) => {
    setState((prev) => ({ ...prev, activeWeek: week }));
  };

  const handleAddWeek = (weekName: string) => {
    if (!isAdmin) return;
    setState((prev) => {
      if (prev.weekLabels.includes(weekName)) {
        return { ...prev, activeWeek: weekName };
      }
      return {
        ...prev,
        weekLabels: [...prev.weekLabels, weekName],
        activeWeek: weekName,
      };
    });
  };

  const handleToggleAttendance = (week: string, studentId: string, day: DayKey) => {
    if (!isAdmin) return;
    setState((prev) => {
      const weekMap = prev.tracking.attendance[week] || {};
      const studentMap = weekMap[studentId] || {
        pazartesi: AttendanceStatus.Bos,
        sali: AttendanceStatus.Bos,
        carsamba: AttendanceStatus.Bos,
        persembe: AttendanceStatus.Bos,
        cuma: AttendanceStatus.Bos,
      };
      const current = studentMap[day] ?? AttendanceStatus.Bos;
      const next =
        ATTENDANCE_CYCLE[(ATTENDANCE_CYCLE.indexOf(current) + 1) % ATTENDANCE_CYCLE.length];

      return {
        ...prev,
        tracking: {
          ...prev.tracking,
          attendance: {
            ...prev.tracking.attendance,
            [week]: {
              ...weekMap,
              [studentId]: {
                ...studentMap,
                [day]: next,
              },
            },
          },
        },
      };
    });
  };

  const handleToggleHomework = (week: string, studentId: string, day: DayKey) => {
    if (!isAdmin) return;
    setState((prev) => {
      const weekMap = prev.tracking.homework[week] || {};
      const studentMap = weekMap[studentId] || {
        pazartesi: HomeworkStatus.Bos,
        sali: HomeworkStatus.Bos,
        carsamba: HomeworkStatus.Bos,
        persembe: HomeworkStatus.Bos,
        cuma: HomeworkStatus.Bos,
      };
      const current = studentMap[day] ?? HomeworkStatus.Bos;
      const next =
        HOMEWORK_CYCLE[(HOMEWORK_CYCLE.indexOf(current) + 1) % HOMEWORK_CYCLE.length];

      return {
        ...prev,
        tracking: {
          ...prev.tracking,
          homework: {
            ...prev.tracking.homework,
            [week]: {
              ...weekMap,
              [studentId]: {
                ...studentMap,
                [day]: next,
              },
            },
          },
        },
      };
    });
  };

  const handleAddStudent = (firstName: string, lastInitial: string, number: number) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      students: [
        ...prev.students,
        { id: makeId('stu'), firstName, lastInitial, number },
      ],
    }));
  };

  const handleDeleteStudent = (studentId: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== studentId),
    }));
  };

  // Homework handlers
  const handleAddHomework = (item: Omit<HomeworkItem, 'id' | 'createdAt'>) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      homeworks: [
        { ...item, id: makeId('hw'), createdAt: new Date().toISOString() },
        ...prev.homeworks,
      ],
    }));
  };

  const handleDeleteHomework = (id: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      homeworks: prev.homeworks.filter((h) => h.id !== id),
    }));
  };

  // Lesson plan handlers
  const handleAddPlan = (item: Omit<LessonPlanItem, 'id' | 'createdAt'>) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      lessonPlans: [
        { ...item, id: makeId('lp'), createdAt: new Date().toISOString() },
        ...prev.lessonPlans,
      ],
    }));
  };

  const handleUpdatePlanStatus = (id: string, status: LessonPlanItem['status']) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      lessonPlans: prev.lessonPlans.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
  };

  const handleDeletePlan = (id: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      lessonPlans: prev.lessonPlans.filter((p) => p.id !== id),
    }));
  };

  // Resources handlers
  const handleAddResource = (item: Omit<ResourceItem, 'id' | 'createdAt'>) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      resources: [
        { ...item, id: makeId('res'), createdAt: new Date().toISOString() },
        ...prev.resources,
      ],
    }));
  };

  const handleTogglePin = (id: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === id ? { ...r, pinned: !r.pinned } : r
      ),
    }));
  };

  const handleDeleteResource = (id: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id),
    }));
  };

  // Speaking picker handlers
  const handleToggleHand = (id: string) => {
    setState((prev) => ({
      ...prev,
      speakingStudents: prev.speakingStudents.map((s) =>
        s.id === id ? { ...s, handRaised: !s.handRaised } : s
      ),
    }));
  };

  const handleRecordSpoken = (id: string) => {
    setState((prev) => ({
      ...prev,
      speakingStudents: prev.speakingStudents.map((s) =>
        s.id === id
          ? { ...s, spokenCount: s.spokenCount + 1, handRaised: false }
          : s
      ),
    }));
  };

  const handleRandomizeHands = () => {
    setState((prev) => {
      const ids = prev.speakingStudents.map((s) => s.id);
      const shuffled = [...ids].sort(() => Math.random() - 0.5);
      const selected = new Set(shuffled.slice(0, Math.min(6, shuffled.length)));
      return {
        ...prev,
        speakingStudents: prev.speakingStudents.map((s) => ({
          ...s,
          handRaised: selected.has(s.id),
        })),
      };
    });
  };

  const handleClearAllHands = () => {
    setState((prev) => ({
      ...prev,
      speakingStudents: prev.speakingStudents.map((s) => ({
        ...s,
        handRaised: false,
      })),
    }));
  };

  const handleResetSpeakingCounts = () => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      speakingStudents: prev.speakingStudents.map((s) => ({
        ...s,
        spokenCount: 0,
      })),
    }));
  };

  const handleAddSpeakingStudent = (displayName: string) => {
    if (!isAdmin) return;
    setState((prev) => {
      const nextNum =
        prev.speakingStudents.length > 0
          ? Math.max(...prev.speakingStudents.map((s) => s.number)) + 1
          : 1;
      return {
        ...prev,
        speakingStudents: [
          ...prev.speakingStudents,
          {
            id: makeId('spk'),
            displayName,
            number: nextNum,
            handRaised: false,
            spokenCount: 0,
          },
        ],
      };
    });
  };

  const handleDeleteSpeakingStudent = (id: string) => {
    if (!isAdmin) return;
    setState((prev) => ({
      ...prev,
      speakingStudents: prev.speakingStudents.filter((s) => s.id !== id),
    }));
  };

  const handleImportState = (next: PortalState) => {
    if (!isAdmin) return;
    setState(next);
  };

  const handleResetDefaults = () => {
    if (!isAdmin) return;
    setState(createInitialState());
  };

  const topLinks: { id: SectionId; label: string }[] = [
    { id: 'overview', label: 'Ana Sayfa' },
    { id: 'tracking', label: 'Takip' },
    { id: 'homework', label: 'Ödevler' },
    { id: 'games', label: 'Oyunlar' },
    { id: 'picker', label: 'Söz Hakkı' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9] text-[#0F172A]">
      {/* Strict 3-zone top bar */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0] sticky top-0 z-40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#334155] hover:text-[#0F172A] rounded-lg cursor-pointer"
              aria-label="Menüyü aç"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => navigate('overview')}
              className="font-display text-lg font-semibold tracking-tight text-[#0F2547] whitespace-nowrap shrink-0 cursor-pointer"
            >
              İbrahim ZORLU
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
            {topLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigate(link.id)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 border-b-2 ${
                  activeSection === link.id
                    ? 'text-[#0F2547] border-[#1D4ED8] font-semibold'
                    : 'border-transparent hover:text-[#0F2547]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => navigate('admin')}
            className="px-4 py-2 text-xs font-semibold bg-[#0F2547] text-white rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAdmin ? 'Yönetici Paneli' : 'Yönetici Girişi'}
          </button>
        </div>
      </header>

      {/* Top-Center Deep Academic Navy Banner with Waving Turkish Flag */}
      <div className="academic-hero-bg border-b border-[#0B1F3A]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 flex flex-col items-center text-center">
          <TurkishFlag />
          <h1
            className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight mt-4 max-w-2xl"
            style={{ textWrap: 'balance' }}
          >
            İbrahim ZORLU Eğitim Portalı
          </h1>
          <p className="text-sm text-[#CBD5E1] mt-2 max-w-xl">
            Haftalık ödev ve devamsızlık takibi · Ders planları · Eğitsel oyunlar · Söz hakkı
          </p>
        </div>
      </div>

      {/* Main 3-column desktop workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row gap-6 items-start">
        {/* Left Sidebar: Nav + Dedicated Oyun Alanım */}
        <LeftSidebar
          activeSection={activeSection}
          onSelectSection={navigate}
          games={state.games}
          isAdmin={isAdmin}
          onAddGame={handleAddGame}
          onDeleteGame={handleDeleteGame}
          onLogout={handleLogout}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Center Main Content */}
        <div className="flex-1 min-w-0 w-full">
          {activeSection === 'overview' && (
            <OverviewSection state={state} onNavigate={navigate} />
          )}

          {activeSection === 'tracking' && (
            <WeeklyTrackingSection
              students={state.students}
              tracking={state.tracking}
              activeWeek={state.activeWeek}
              weekLabels={state.weekLabels}
              isAdmin={isAdmin}
              onSelectWeek={handleSelectWeek}
              onAddWeek={handleAddWeek}
              onToggleAttendance={handleToggleAttendance}
              onToggleHomework={handleToggleHomework}
              onAddStudent={handleAddStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}

          {activeSection === 'homework' && (
            <HomeworkSection
              homeworks={state.homeworks}
              weekLabels={state.weekLabels}
              activeWeek={state.activeWeek}
              isAdmin={isAdmin}
              onAddHomework={handleAddHomework}
              onDeleteHomework={handleDeleteHomework}
            />
          )}

          {activeSection === 'plans' && (
            <LessonPlansSection
              plans={state.lessonPlans}
              weekLabels={state.weekLabels}
              activeWeek={state.activeWeek}
              isAdmin={isAdmin}
              onAddPlan={handleAddPlan}
              onUpdateStatus={handleUpdatePlanStatus}
              onDeletePlan={handleDeletePlan}
            />
          )}

          {activeSection === 'games' && (
            <GamesSection
              games={state.games}
              isAdmin={isAdmin}
              onAddGame={handleAddGame}
              onDeleteGame={handleDeleteGame}
            />
          )}

          {activeSection === 'resources' && (
            <ResourcesSection
              resources={state.resources}
              isAdmin={isAdmin}
              onAddResource={handleAddResource}
              onTogglePin={handleTogglePin}
              onDeleteResource={handleDeleteResource}
            />
          )}

          {activeSection === 'picker' && (
            <SpeakingPickerSection
              students={state.speakingStudents}
              isAdmin={isAdmin}
              onToggleHand={handleToggleHand}
              onRecordSpoken={handleRecordSpoken}
              onRandomizeHands={handleRandomizeHands}
              onClearAllHands={handleClearAllHands}
              onResetCounts={handleResetSpeakingCounts}
              onAddStudent={handleAddSpeakingStudent}
              onDeleteStudent={handleDeleteSpeakingStudent}
            />
          )}

          {activeSection === 'admin' && (
            <AdminSection
              isAdmin={isAdmin}
              state={state}
              onLogin={handleLogin}
              onLogout={handleLogout}
              onImportState={handleImportState}
              onResetDefaults={handleResetDefaults}
            />
          )}
        </div>

        {/* Right Sidebar: Live Analog/Digital Clock + Rotating Turkish Quotes */}
        <aside className="w-full lg:w-[280px] shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 lg:sticky lg:top-22">
          <ClockWidget />
          <QuoteWidget />
        </aside>
      </main>

      {/* Quiet minimal footer */}
      <footer className="border-t border-[#E2E8F0] bg-white mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>İbrahim ZORLU Eğitim Portalı</span>
          <span>Öğrenciler için açık erişim · Yönetim yalnızca eğitmen yetkisindedir</span>
        </div>
      </footer>
    </div>
  );
}
