import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Hand,
  Plus,
  RotateCcw,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { SpeakingStudent } from '../types';
import { maskLastName } from '../utils/helpers';

interface SpeakingPickerSectionProps {
  students: SpeakingStudent[];
  isAdmin: boolean;
  onToggleHand: (id: string) => void;
  onRecordSpoken: (id: string) => void;
  onRandomizeHands: () => void;
  onClearAllHands: () => void;
  onResetCounts: () => void;
  onAddStudent: (displayName: string) => void;
  onDeleteStudent: (id: string) => void;
}

export function SpeakingPickerSection({
  students,
  isAdmin,
  onToggleHand,
  onRecordSpoken,
  onRandomizeHands,
  onClearAllHands,
  onResetCounts,
  onAddStudent,
  onDeleteStudent,
}: SpeakingPickerSectionProps) {
  const [onlyRaised, setOnlyRaised] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [awardedNotice, setAwardedNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const raisedCount = students.filter((s) => s.handRaised).length;
  const eligible = onlyRaised ? students.filter((s) => s.handRaised) : students;
  const selectedStudent = students.find((s) => s.id === selectedId) || null;

  const handlePick = () => {
    if (isSpinning) return;
    const pool = eligible.length > 0 ? eligible : [];
    if (pool.length === 0) return;

    setAwardedNotice(null);
    setSelectedId(null);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || pool.length === 1) {
      const winner = pool[Math.floor(Math.random() * pool.length)];
      setHighlightedId(winner.id);
      setSelectedId(winner.id);
      return;
    }

    setIsSpinning(true);
    let step = 0;
    const totalSteps = 16;

    timerRef.current = window.setInterval(() => {
      step += 1;
      const randomCandidate = pool[Math.floor(Math.random() * pool.length)];
      setHighlightedId(randomCandidate.id);

      if (step >= totalSteps) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        const winner = pool[Math.floor(Math.random() * pool.length)];
        setHighlightedId(winner.id);
        setSelectedId(winner.id);
        setIsSpinning(false);
      }
    }, 75);
  };

  const handleAward = () => {
    if (!selectedStudent) return;
    onRecordSpoken(selectedStudent.id);
    setAwardedNotice(`${selectedStudent.displayName} adlı öğrenciye söz hakkı verildi.`);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const masked = maskLastName(newName);
    onAddStudent(masked.displayName);
    setNewName('');
  };

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547] tracking-tight">
              Söz Hakkı Seçici
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              {students.length} öğrenci · <span className="tabular-nums font-medium text-[#0F2547]">{raisedCount}</span> kişi parmak kaldırıyor
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-md self-start">
            <button
              type="button"
              onClick={() => setOnlyRaised(true)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                onlyRaised
                  ? 'bg-white text-[#0F2547] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2547]'
              }`}
            >
              Parmak Kaldıranlar ({raisedCount})
            </button>
            <button
              type="button"
              onClick={() => setOnlyRaised(false)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                !onlyRaised
                  ? 'bg-white text-[#0F2547] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F2547]'
              }`}
            >
              Tüm Sınıf ({students.length})
            </button>
          </div>
        </div>

        {/* Picker stage */}
        <div className="mt-5 p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-center">
          {selectedStudent ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#1D4ED8]">Seçilen Öğrenci</p>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2547]">
                {selectedStudent.displayName}
              </p>
              <p className="text-xs text-[#475569]">
                {selectedStudent.handRaised
                  ? 'Parmak kaldırıyor — söz hakkı verilebilir.'
                  : 'Bu öğrenci şu an parmak kaldırmıyor.'}
              </p>
              {awardedNotice && (
                <p className="text-xs font-semibold text-[#15803D] pt-1">{awardedNotice}</p>
              )}
              <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5">
                {selectedStudent.handRaised && (
                  <button
                    type="button"
                    onClick={handleAward}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#15803D] text-white rounded-md hover:bg-[#166534] transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Söz Hakkı Ver (+1)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePick}
                  disabled={isSpinning || eligible.length === 0}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Tekrar Seç</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="font-display text-2xl font-semibold text-[#0F2547]">
                {isSpinning && highlightedId
                  ? students.find((s) => s.id === highlightedId)?.displayName || 'Seçiliyor...'
                  : eligible.length === 0
                  ? 'Parmak kaldıran öğrenci yok'
                  : 'Söz hakkı vermek için bir öğrenci seçin'}
              </p>
              <p className="text-xs text-[#64748B]">
                {eligible.length === 0
                  ? 'Öğrenci kartlarına tıklayarak parmak kaldırabilir veya "Tüm Sınıf" moduna geçebilirsiniz.'
                  : `${eligible.length} aday arasından rastgele seçim yapılacaktır.`}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handlePick}
                  disabled={isSpinning || eligible.length === 0}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>{isSpinning ? 'Seçiliyor...' : 'Rastgele Öğrenci Seç'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Utility actions */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRandomizeHands}
              className="px-3 py-1.5 text-xs font-medium border border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer"
            >
              Rastgele 6 Parmak Kaldır
            </button>
            <button
              type="button"
              onClick={onClearAllHands}
              className="px-3 py-1.5 text-xs font-medium border border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9] rounded-md transition-colors cursor-pointer"
            >
              Tüm Parmakları İndir
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onResetCounts}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F2547] rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Sayaçları Sıfırla</span>
              </button>
            )}
          </div>

          {isAdmin && (
            <form onSubmit={handleAdd} className="flex items-center gap-1.5">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Öğrenci ekle..."
                className="w-36 px-2.5 py-1.5 text-xs border border-[#CBD5E1] rounded-md"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-[#0F2547] text-white rounded-md hover:bg-[#1E3A5F] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ekle</span>
              </button>
            </form>
          )}
        </div>

        {/* 20 Student Roster Grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {students.map((student) => {
            const isHighlighted = highlightedId === student.id;
            const isWinner = selectedId === student.id;
            return (
              <div
                key={student.id}
                className={`relative rounded-md border p-3 transition-colors ${
                  isWinner
                    ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                    : isHighlighted
                    ? 'border-[#1D4ED8]/70 bg-[#EFF6FF]'
                    : student.handRaised
                    ? 'border-[#15803D]/35 bg-[#F0FDF4]'
                    : 'border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleHand(student.id)}
                  className="w-full text-left cursor-pointer"
                  title="Parmak kaldırma durumunu değiştir"
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                      #{String(student.number).padStart(2, '0')}
                    </span>
                    {student.handRaised && (
                      <Hand className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#0F2547] truncate">
                    {student.displayName}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5 tabular-nums">
                    {student.handRaised ? 'Parmak kaldırdı' : 'Dinliyor'} · {student.spokenCount} söz
                  </p>
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onDeleteStudent(student.id)}
                    title="Öğrenciyi çıkar"
                    className="absolute top-1.5 right-1.5 p-1 text-[#94A3B8] hover:text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
