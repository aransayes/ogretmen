import { ArrowRight, CalendarPlus } from 'lucide-react';
import { PortalState, SectionId } from '../types';
import { buildGoogleCalendarUrl, formatTurkishDate } from '../utils/helpers';

interface OverviewSectionProps {
  state: PortalState;
  onNavigate: (section: SectionId) => void;
}

export function OverviewSection({ state, onNavigate }: OverviewSectionProps) {
  const pinnedAnnouncements = state.resources
    .filter((r) => r.pinned)
    .slice(0, 2);
  const upcomingHomeworks = state.homeworks.slice(0, 3);
  const recentPlans = state.lessonPlans.slice(0, 3);
  const raisedCount = state.speakingStudents.filter((s) => s.handRaised).length;

  return (
    <div className="space-y-5">
      {/* Compact quantitative overview row */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
        <button
          type="button"
          onClick={() => onNavigate('tracking')}
          className="text-left sm:pr-4 cursor-pointer group"
        >
          <p className="text-xs text-[#64748B] group-hover:text-[#1D4ED8] transition-colors">
            Takip Edilen Öğrenci
          </p>
          <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-1">
            {state.students.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('homework')}
          className="text-left pt-3 sm:pt-0 sm:px-4 cursor-pointer group"
        >
          <p className="text-xs text-[#64748B] group-hover:text-[#1D4ED8] transition-colors">
            Aktif Ödev
          </p>
          <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-1">
            {state.homeworks.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('plans')}
          className="text-left pt-3 sm:pt-0 sm:px-4 cursor-pointer group"
        >
          <p className="text-xs text-[#64748B] group-hover:text-[#1D4ED8] transition-colors">
            Ders Planı
          </p>
          <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-1">
            {state.lessonPlans.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('picker')}
          className="text-left pt-3 sm:pt-0 sm:pl-4 cursor-pointer group"
        >
          <p className="text-xs text-[#64748B] group-hover:text-[#1D4ED8] transition-colors">
            Parmak Kaldıran
          </p>
          <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums mt-1">
            {raisedCount}/{state.speakingStudents.length}
          </p>
        </button>
      </div>

      {/* Pinned teacher announcement */}
      {pinnedAnnouncements.length > 0 && (
        <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-xl font-semibold text-[#0F2547]">
              Öğretmen Notu
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
            >
              <span>Tüm Duyurular</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="divide-y divide-[#E2E8F0]">
            {pinnedAnnouncements.map((item) => (
              <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-[#0F2547]">{item.title}</h3>
                <p className="text-sm text-[#334155] leading-relaxed mt-1">{item.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Upcoming homework preview */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h2 className="font-display text-xl font-semibold text-[#0F2547]">
            Güncel Ödevler
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('homework')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
          >
            <span>Tümünü Gör</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {upcomingHomeworks.length === 0 ? (
            <p className="py-6 text-sm text-[#64748B]">Henüz ödev eklenmemiş.</p>
          ) : (
            upcomingHomeworks.map((hw) => (
              <div
                key={hw.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs text-[#64748B]">
                    <span className="font-semibold text-[#1D4ED8]">{hw.subject}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span className="tabular-nums">{formatTurkishDate(hw.dueDate)}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0F2547] mt-0.5 truncate">
                    {hw.title}
                  </p>
                </div>
                <a
                  href={buildGoogleCalendarUrl(hw)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[#CBD5E1] text-[#0F2547] hover:border-[#1D4ED8] hover:text-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>Google Takvime Ekle</span>
                </a>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Weekly lesson plan preview */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h2 className="font-display text-xl font-semibold text-[#0F2547]">
            Ders Planından Özet
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('plans')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
          >
            <span>Planlara Git</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {recentPlans.length === 0 ? (
            <p className="py-6 text-sm text-[#64748B]">Henüz ders planı eklenmemiş.</p>
          ) : (
            recentPlans.map((plan) => (
              <div key={plan.id} className="py-3.5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0F2547]">{plan.subject}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{plan.weekLabel}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{plan.status}</span>
                  </div>
                  <p className="text-sm font-medium text-[#0F2547] mt-0.5">{plan.topic}</p>
                </div>
                <span className="font-mono text-xs text-[#64748B] tabular-nums shrink-0">
                  {plan.durationMinutes} dk
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
