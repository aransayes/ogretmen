import React, { useState } from 'react';
import {
  Download,
  FileText,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DayKey, LessonPlanAttachment, LessonPlanItem } from '../types';
import { DAY_LIST } from '../data/seedData';
import { formatFileSize } from '../utils/helpers';

interface LessonPlansSectionProps {
  plans: LessonPlanItem[];
  weekLabels: string[];
  activeWeek: string;
  isAdmin: boolean;
  onAddPlan: (item: Omit<LessonPlanItem, 'id' | 'createdAt'>) => void;
  onUpdateStatus: (id: string, status: LessonPlanItem['status']) => void;
  onDeletePlan: (id: string) => void;
}

const MAX_FILE_BYTES = 1_200_000; // ~1.2MB safe localStorage limit

export function LessonPlansSection({
  plans,
  weekLabels,
  activeWeek,
  isAdmin,
  onAddPlan,
  onUpdateStatus,
  onDeletePlan,
}: LessonPlansSectionProps) {
  const [filterWeek, setFilterWeek] = useState<string>('tumu');
  const [showForm, setShowForm] = useState(false);
  const [weekLabel, setWeekLabel] = useState(activeWeek);
  const [day, setDay] = useState<DayKey>('pazartesi');
  const [subject, setSubject] = useState('Türkçe');
  const [topic, setTopic] = useState('');
  const [outcome, setOutcome] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(40);
  const [status, setStatus] = useState<LessonPlanItem['status']>('Planlandı');
  const [notes, setNotes] = useState('');
  const [attachment, setAttachment] = useState<LessonPlanAttachment | undefined>(undefined);
  const [uploadError, setUploadError] = useState('');
  const [previewPlan, setPreviewPlan] = useState<LessonPlanItem | null>(null);

  const filtered =
    filterWeek === 'tumu' ? plans : plans.filter((p) => p.weekLabel === filterWeek);

  const dayLabelMap: Record<DayKey, string> = {
    pazartesi: 'Pazartesi',
    sali: 'Salı',
    carsamba: 'Çarşamba',
    persembe: 'Perşembe',
    cuma: 'Cuma',
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_BYTES) {
      setUploadError('Dosya boyutu tarayıcı hafızası için 1.2 MB altında olmalıdır.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (file.type.startsWith('text/') || /\.(txt|md|csv|json)$/i.test(file.name)) {
        const textReader = new FileReader();
        textReader.onload = () => {
          setAttachment({
            name: file.name,
            type: file.type || 'text/plain',
            size: file.size,
            dataUrl: result,
            textPreview:
              typeof textReader.result === 'string'
                ? textReader.result.slice(0, 4000)
                : undefined,
          });
        };
        textReader.readAsText(file, 'utf-8');
      } else {
        setAttachment({
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: file.size,
          dataUrl: result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError('');
    if (!topic.trim()) {
      setUploadError('Lütfen ders konusunu giriniz.');
      return;
    }
    onAddPlan({
      weekLabel,
      day,
      subject: subject.trim() || 'Genel',
      topic: topic.trim(),
      outcome: outcome.trim() || 'Konu kazanımları işlenecektir.',
      durationMinutes: Number(durationMinutes) || 40,
      status,
      notes: notes.trim() || undefined,
      attachment,
    });
    setTopic('');
    setOutcome('');
    setNotes('');
    setAttachment(undefined);
    setShowForm(false);
  };

  const statusColor = (st: LessonPlanItem['status']) => {
    if (st === 'İşlendi') return 'text-[#15803D]';
    if (st === 'Ertelendi') return 'text-[#B45309]';
    return 'text-[#0369A1]';
  };

  return (
    <section className="space-y-5">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0F2547] tracking-tight">
              Haftalık Ders Planlarım
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Haftalık konu dağılımı, kazanımlar ve yüklenen plan dosyaları
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setShowForm((v) => !v);
                setUploadError('');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors self-start whitespace-nowrap cursor-pointer"
            >
              {showForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{showForm ? 'Formu Kapat' : 'Ders Planı Ekle'}</span>
            </button>
          )}
        </div>

        {/* Week Filter */}
        <div className="flex flex-wrap items-center gap-1.5 py-4 border-b border-[#E2E8F0]">
          <button
            type="button"
            onClick={() => setFilterWeek('tumu')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              filterWeek === 'tumu'
                ? 'bg-[#0F2547] text-white'
                : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
            }`}
          >
            Tüm Haftalar ({plans.length})
          </button>
          {weekLabels.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setFilterWeek(w)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterWeek === w
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Add lesson plan form */}
        {isAdmin && showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-4 p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Hafta</label>
                <select
                  value={weekLabel}
                  onChange={(e) => setWeekLabel(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                >
                  {weekLabels.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Gün</label>
                <select
                  value={day}
                  onChange={(e) => setDay(e.target.value as DayKey)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                >
                  {DAY_LIST.map((d) => (
                    <option key={d.key} value={d.key}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Ders Adı</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Örn: Türkçe"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#334155] mb-1">Konu</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Örn: Sözcükte Anlam ve Deyimler"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Süre (Dakika)
                </label>
                <input
                  type="number"
                  min={10}
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Kazanım</label>
              <input
                type="text"
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="Örn: Okuduğu metinde deyimlerin anlamını bağlamdan çıkarır."
                className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Öğretmen Notu (İsteğe bağlı)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Etkinlik veya araç-gereç notu"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Durum</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as LessonPlanItem['status'])}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#CBD5E1] rounded-md"
                >
                  <option value="Planlandı">Planlandı</option>
                  <option value="İşlendi">İşlendi</option>
                  <option value="Ertelendi">Ertelendi</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Haftalık Plan Dosyası Yükle (PDF, metin, görsel — en fazla 1.2 MB)
              </label>
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-white border border-dashed border-[#94A3B8] rounded-md hover:border-[#1D4ED8] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#475569]" />
                <span>{attachment ? attachment.name : 'Dosya seçin...'}</span>
                <input
                  type="file"
                  accept=".pdf,.txt,.md,.csv,.doc,.docx,image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
              {attachment && (
                <button
                  type="button"
                  onClick={() => setAttachment(undefined)}
                  className="ml-2 text-xs text-[#B91C1C] hover:underline cursor-pointer"
                >
                  Kaldır
                </button>
              )}
            </div>

            {uploadError && <p className="text-xs text-[#B91C1C]">{uploadError}</p>}

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Planı Kaydet
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 py-2 text-xs font-medium text-[#475569] hover:text-[#0F2547] cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
          </form>
        )}

        {/* Lesson plans list */}
        <div className="mt-4 divide-y divide-[#E2E8F0]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#64748B]">
              Bu hafta için ders planı bulunmuyor.
            </div>
          ) : (
            filtered.map((plan) => (
              <article
                key={plan.id}
                className="py-5 first:pt-2 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0F2547]">{plan.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.weekLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dayLabelMap[plan.day]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{plan.durationMinutes} dk</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${statusColor(plan.status)}`}>
                      {plan.status}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0F2547]">
                    {plan.topic}
                  </h3>
                  <p className="text-sm text-[#334155]">
                    <span className="font-medium text-[#0F2547]">Kazanım:</span> {plan.outcome}
                  </p>
                  {plan.notes && (
                    <p className="text-xs text-[#475569]">Not: {plan.notes}</p>
                  )}

                  {plan.attachment && (
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={plan.attachment.dataUrl}
                        download={plan.attachment.name}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>
                          {plan.attachment.name} ({formatFileSize(plan.attachment.size)})
                        </span>
                      </a>
                      {plan.attachment.textPreview && (
                        <button
                          type="button"
                          onClick={() => setPreviewPlan(plan)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] hover:text-[#0F2547] cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Önizle</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {isAdmin && (
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label="Plan durumu"
                      value={plan.status}
                      onChange={(e) =>
                        onUpdateStatus(plan.id, e.target.value as LessonPlanItem['status'])
                      }
                      className="px-2.5 py-1.5 text-xs border border-[#CBD5E1] rounded-md bg-white cursor-pointer"
                    >
                      <option value="Planlandı">Planlandı</option>
                      <option value="İşlendi">İşlendi</option>
                      <option value="Ertelendi">Ertelendi</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => onDeletePlan(plan.id)}
                      title="Planı sil"
                      className="p-2 text-[#94A3B8] hover:text-[#B91C1C] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>

      {/* Inline text attachment preview modal */}
      {previewPlan && previewPlan.attachment?.textPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="bg-white border border-[#E2E8F0] rounded-lg max-w-2xl w-full max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0F2547]">
                  {previewPlan.attachment.name}
                </h3>
                <p className="text-xs text-[#64748B]">{previewPlan.topic}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPlan(null)}
                className="p-1.5 text-[#475569] hover:text-[#0F2547] rounded-md cursor-pointer"
                aria-label="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <pre className="p-5 overflow-auto text-xs font-mono text-[#1E3A5F] whitespace-pre-wrap leading-relaxed bg-[#F8FAFC]">
              {previewPlan.attachment.textPreview}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
