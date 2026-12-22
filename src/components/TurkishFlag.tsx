export function TurkishFlag() {
  return (
    <div className="flex flex-col items-center justify-center select-none" aria-label="Dalgalanan Türk Bayrağı">
      <div className="relative flex items-start">
        {/* Subtle vertical flagpole */}
        <div className="flex flex-col items-center mr-0.5 pt-0.5">
          <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#F5D77F] via-[#D4AF37] to-[#9A7B1C] border border-[#8A6D14]/40" />
          <div className="w-1 h-[96px] sm:h-[112px] bg-gradient-to-r from-[#CBD5E1] via-[#F8FAFC] to-[#94A3B8] rounded-b-sm" />
        </div>

        {/* Waving cloth container */}
        <div className="turkish-flag-wrap relative overflow-hidden rounded-[2px] shadow-[0_8px_22px_rgba(17,24,39,0.16)] w-[126px] h-[84px] sm:w-[150px] sm:h-[100px] mt-1">
          <svg
            viewBox="0 0 1200 800"
            className="w-full h-full block"
            role="img"
            aria-label="Türk Bayrağı"
          >
            <rect width="1200" height="800" fill="#E30A17" />
            {/* Outer white crescent circle (official proportions) */}
            <circle cx="425" cy="400" r="200" fill="#FFFFFF" />
            {/* Inner crimson cutout circle */}
            <circle cx="475" cy="400" r="160" fill="#E30A17" />
            {/* Five-pointed star angled toward crescent opening */}
            <polygon
              fill="#FFFFFF"
              points="583.334,400 764.235,458.779 652.431,304.894 652.431,495.106 764.235,341.221"
            />
          </svg>

          {/* Subtle cloth wave depth & light sheen */}
          <div
            aria-hidden="true"
            className="turkish-flag-fold absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.14) 0%, rgba(255,255,255,0.14) 18%, rgba(0,0,0,0.12) 40%, rgba(255,255,255,0.16) 62%, rgba(0,0,0,0.15) 84%, rgba(255,255,255,0.08) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="turkish-flag-sheen absolute inset-y-0 w-1/3 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
