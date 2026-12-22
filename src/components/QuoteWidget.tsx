import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { TURKISH_QUOTES } from '../data/quotes';
import { getNextRandomQuoteIndex } from '../utils/helpers';

export function QuoteWidget() {
  const [quoteIdx, setQuoteIdx] = useState<number>(() =>
    getNextRandomQuoteIndex(TURKISH_QUOTES.length)
  );

  const quote = TURKISH_QUOTES[quoteIdx] || TURKISH_QUOTES[0];

  const handleNext = () => {
    setQuoteIdx((prev) => getNextRandomQuoteIndex(TURKISH_QUOTES.length, prev));
  };

  return (
    <section
      className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      aria-label="Türk Edebiyatından Alıntı"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-sans text-xs font-semibold text-[#475569]">Günün Alıntısı</h2>
        <button
          type="button"
          onClick={handleNext}
          title="Başka bir söz getir"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#1D4ED8] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Değiştir</span>
        </button>
      </div>

      <blockquote className="font-display text-[17px] leading-[1.6] text-[#0F2547] italic">
        “{quote.text}”
      </blockquote>

      <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
        <p className="text-sm font-semibold text-[#0F172A]">{quote.author}</p>
        <p className="text-xs text-[#64748B] mt-0.5">{quote.work}</p>
      </div>
    </section>
  );
}
