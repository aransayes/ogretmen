import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  AttendanceStatus,
  DayKey,
  HomeworkStatus,
  StudentRecord,
  WeeklyTrackingData,
} from '../types';
import { DAY_LIST } from '../data/seedData';
import { maskLastName } from '../utils/helpers';

interface WeeklyTrackingSectionProps {
  students: StudentRecord[];
  tracking: WeeklyTrackingData;
  activeWeek: string;
  weekLabels: string[];
  isAdmin: boolean;
  onSelectWeek: (week: string) => void;
  onAddWeek: (weekName: string) => void;
  onToggleAttendance: (week: string, studentId: string, day: DayKey) => void;
  onToggleHomework: (week: string, studentId: string, day: DayKey) => void;
  onAddStudent: (firstName: string, lastInitial: string, number: number) => void;
  onDeleteStudent: (studentId: string) => void;
}

type TabMode = 'devamsizlik' | 'odev';

function renderAttendanceBadge(status: AttendanceStatus) {
  switch (status) {
    case AttendanceStatus.Geldi:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D]">
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span>Geldi</span>
        </span>
      );
    case AttendanceStatus.Gelmedi:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
          <X className="w-3.5 h-3.5 shrink-0" />
          <span>Gelmedi</span>
        </span>
      );
    case AttendanceStatus.Izinli:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0369A1]">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>İzinli</span>
        </span>
      );
    case AttendanceStatus.Gec:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309]">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>Geç</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
          <Minus className="w-3.5 h-3.5 shrink-0" />
          <span>—</span>
        </span>
      );
  }
}

function renderHomeworkBadge(status: HomeworkStatus) {
  switch (status) {
    case HomeworkStatus.Yapildi:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D]">
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span>Yapıldı</span>
        </span>
      );
    case HomeworkStatus.Eksik:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309]">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Eksik</span>
        </span>
      );
    case HomeworkStatus.Yapilmadi:
      return (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
          <X className="w-3.5 h-3.5 shrink-0" />
          <span>Yapılmadı</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
          <Minus className="w-3.5 h-3.5 shrink-0" />
          <span>—</span>
        </span>
      );
  }
}

export function WeeklyTrackingSection({
  students,
  tracking,
  activeWeek,
  weekLabels,
  isAdmin,
  onSelectWeek,
  onAddWeek,
  onToggleAttendance,
  onToggleHomework,
  onAddStudent,
  onDeleteStudent,
}: WeeklyTrackingSectionProps) {
  const [mode, setMode] = useState<TabMode>('devamsizlik');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentNum, setNewStudentNum] = useState('');
  const [newWeekName, setNewWeekName] = useState('');
  const [showStudentForm, setShowStudentForm] = useState(false);

  const weekAttendance = tracking.attendance[activeWeek] || {};
  const weekHomework = tracking.homework[activeWeek] || {};

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const { firstName, lastInitial } = maskLastName(newStudentName);
    const num = Number(newStudentNum) || (students.length > 0 ? Math.max(...students.map((s) => s.number)) + 1 : 101);
    onAddStudent(firstName, lastInitial || 'X***', num);
    setNewStudentName('');
    setNewStudentNum('');
    setShowStudentForm(false);
  };

  const handleAddWeek = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newWeekName.trim();
    if (!label) return;
    onAddWeek(label);
    setNewWeekName('');
  };

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547] tracking-tight">
              Haftalık Öğrenci Takibi
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              {students.length} öğrenci · Soyisimler gizlilik için kısaltılmıştır
              {isAdmin ? ' · Değiştirmek için hücrelere tıklayın' : ' · Yalnızca görüntüleme'}
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-md self-start">
            <button
              type="button"
              onClick={() => setMode('devamsizlik')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'devamsizlik'
                  ? 'bg-white text-[#0F2547] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2547]'
              }`}
            >
              Devamsızlık Takibi
            </button>
            <button
              type="button"
              onClick={() => setMode('odev')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'odev'
                  ? 'bg-white text-[#0F2547] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2547]'
              }`}
            >
              Ödev Takibi
            </button>
          </div>
        </div>

        {/* Week Selector Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-4 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-1.5">
            {weekLabels.map((label) => {
              const selected = label === activeWeek;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onSelectWeek(label)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-2">
              <form onSubmit={handleAddWeek} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={newWeekName}
                  onChange={(e) => setNewWeekName(e.target.value)}
                  placeholder="Yeni hafta..."
                  className="w-28 px-2.5 py-1.5 text-xs border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 text-xs font-medium border border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Hafta Ekle
                </button>
              </form>
              <button
                type="button"
                onClick={() => setShowStudentForm((v) => !v)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#0F2547] text-white rounded-md hover:bg-[#1E3A5F] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Öğrenci Ekle</span>
              </button>
            </div>
          )}
        </div>

        {/* Admin add student form */}
        {isAdmin && showStudentForm && (
          <form
            onSubmit={handleAddStudent}
            className="mt-4 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
          >
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Öğrenci Adı Soyadı
              </label>
              <input
                type="text"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="Örn: Selin Aksoy (Soyisim gizlenir)"
                className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Okul No (İsteğe bağlı)
              </label>
              <input
                type="number"
                value={newStudentNum}
                onChange={(e) => setNewStudentNum(e.target.value)}
                placeholder="Örn: 111"
                className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/25 focus:border-[#1D4ED8]"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Listeye Ekle
              </button>
              <button
                type="button"
                onClick={() => setShowStudentForm(false)}
                className="px-3 py-2 text-xs font-medium text-[#475569] hover:text-[#0F2547] cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
          </form>
        )}

        {/* Tracking Matrix Table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-left">
                <th className="py-2.5 pr-3 text-xs font-semibold text-[#64748B] w-16">No</th>
                <th className="py-2.5 pr-4 text-xs font-semibold text-[#64748B]">Öğrenci</th>
                {DAY_LIST.map((d) => (
                  <th
                    key={d.key}
                    className="py-2.5 px-2 text-xs font-semibold text-[#64748B] text-center"
                  >
                    {d.label}
                  </th>
                ))}
                <th className="py-2.5 pl-3 text-xs font-semibold text-[#64748B] text-right">
                  {mode === 'devamsizlik' ? 'Katılım' : 'Tamamlanan'}
                </th>
                {isAdmin && (
                  <th className="py-2.5 pl-2 text-xs font-semibold text-[#64748B] text-right w-10">
                    Sil
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {students.map((student) => {
                const rowAtt = weekAttendance[student.id];
                const rowHw = weekHomework[student.id];

                let positiveCount = 0;
                let totalRecorded = 0;
                DAY_LIST.forEach((d) => {
                  if (mode === 'devamsizlik') {
                    const st = rowAtt?.[d.key] ?? AttendanceStatus.Bos;
                    if (st !== AttendanceStatus.Bos) {
                      totalRecorded += 1;
                      if (st === AttendanceStatus.Geldi || st === AttendanceStatus.Gec) {
                        positiveCount += 1;
                      }
                    }
                  } else {
                    const st = rowHw?.[d.key] ?? HomeworkStatus.Bos;
                    if (st !== HomeworkStatus.Bos) {
                      totalRecorded += 1;
                      if (st === HomeworkStatus.Yapildi) {
                        positiveCount += 1;
                      }
                    }
                  }
                });

                return (
                  <tr
                    key={student.id}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="py-3 pr-3 font-mono text-xs text-[#64748B] tabular-nums">
                      {student.number}
                    </td>
                    <td className="py-3 pr-4 text-sm font-medium text-[#0F2547] whitespace-nowrap">
                      {student.firstName}{' '}
                      <span className="text-[#64748B] font-normal">{student.lastInitial}</span>
                    </td>
                    {DAY_LIST.map((d) => {
                      const attStatus = rowAtt?.[d.key] ?? AttendanceStatus.Bos;
                      const hwStatus = rowHw?.[d.key] ?? HomeworkStatus.Bos;

                      return (
                        <td key={d.key} className="py-2 px-1 text-center">
                          {isAdmin ? (
                            <button
                              type="button"
                              onClick={() =>
                                mode === 'devamsizlik'
                                  ? onToggleAttendance(activeWeek, student.id, d.key)
                                  : onToggleHomework(activeWeek, student.id, d.key)
                              }
                              title="Durumu değiştirmek için tıklayın"
                              className="w-full py-1.5 px-2 rounded-md border border-transparent hover:border-[#CBD5E1] hover:bg-white transition-colors cursor-pointer"
                            >
                              {mode === 'devamsizlik'
                                ? renderAttendanceBadge(attStatus)
                                : renderHomeworkBadge(hwStatus)}
                            </button>
                          ) : (
                            <div className="py-1.5 px-2">
                              {mode === 'devamsizlik'
                                ? renderAttendanceBadge(attStatus)
                                : renderHomeworkBadge(hwStatus)}
                            </div>
                          )}
                        </td>
                      );
                    })}
                    <td className="py-3 pl-3 font-mono text-xs font-medium text-[#334155] text-right tabular-nums">
                      {totalRecorded > 0 ? `${positiveCount}/${totalRecorded}` : '—'}
                    </td>
                    {isAdmin && (
                      <td className="py-2 pl-2 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteStudent(student.id)}
                          title="Öğrenciyi listeden kaldır"
                          className="p-1.5 text-[#94A3B8] hover:text-[#B91C1C] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Clean unboxed legend */}
        <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B]">
          {mode === 'devamsizlik' ? (
            <>
              <span className="font-medium text-[#334155]">Durum sırası:</span>
              {renderAttendanceBadge(AttendanceStatus.Geldi)}
              {renderAttendanceBadge(AttendanceStatus.Gelmedi)}
              {renderAttendanceBadge(AttendanceStatus.Izinli)}
              {renderAttendanceBadge(AttendanceStatus.Gec)}
            </>
          ) : (
            <>
              <span className="font-medium text-[#334155]">Durum sırası:</span>
              {renderHomeworkBadge(HomeworkStatus.Yapildi)}
              {renderHomeworkBadge(HomeworkStatus.Eksik)}
              {renderHomeworkBadge(HomeworkStatus.Yapilmadi)}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
