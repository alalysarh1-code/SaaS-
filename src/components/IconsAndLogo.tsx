import { useState } from 'react';

export function EnjazLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#111518" />
      <path
        d="M9.5 11.5H26.5L23.5 15.5H13.5V17.5H22.2L19.6 21H13.5V24.5H26L23 28H9.5V11.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M23.5 11.5L27.5 11.5L24.5 15.5H20.5L23.5 11.5Z"
        fill="#10B981"
      />
      <circle cx="25.5" cy="24.5" r="2.6" fill="#D4AF37" />
    </svg>
  );
}

export function AvatarImage({
  src,
  alt,
  className = 'w-14 h-14',
  accent = '#059669',
  fit = 'contain',
}: {
  src: string;
  alt: string;
  className?: string;
  accent?: string;
  fit?: 'cover' | 'contain';
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-xl text-white shrink-0`}
        style={{ background: `linear-gradient(135deg, #111518 0%, ${accent} 100%)` }}
        aria-label={alt}
      >
        <div className="w-1/2 h-1/2 rounded-full border-2 border-white/60" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${fit === 'contain' ? 'object-contain' : 'object-cover'} object-center shrink-0 bg-[#111516]`}
    />
  );
}

export function ChannelBrandIcon({ id, className = 'w-5 h-5' }: { id: string; className?: string }) {
  if (id === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5C6.75 2.5 2.5 6.62 2.5 11.7c0 1.8.53 3.48 1.44 4.9L2.7 21.5l5.12-1.31a9.6 9.6 0 0 0 4.18.96c5.25 0 9.5-4.12 9.5-9.2S17.25 2.5 12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9.1 8.4c.2-.35.42-.36.68-.36h.55c.18 0 .42.04.58.43.18.43.62 1.48.67 1.59.06.11.09.25.01.4-.08.15-.12.24-.24.37-.12.14-.25.31-.36.41-.12.12-.24.25-.1.48.13.23.6 1 1.3 1.62.9.79 1.65 1.04 1.89 1.15.23.12.37.1.51-.06.14-.16.59-.68.75-.91.16-.23.31-.19.53-.11.21.08 1.35.63 1.58.75.23.12.39.18.45.28.06.1.06.59-.14 1.15-.2.57-1.18 1.11-1.63 1.16-.42.05-.95.07-1.54-.12-.36-.12-.83-.28-1.43-.54-2.51-1.08-4.15-3.6-4.28-3.77-.12-.17-1.02-1.35-1.02-2.58 0-1.22.64-1.82.87-2.06Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (id === 'slack') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M6.5 14.5a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5Z" stroke="currentColor" strokeWidth="1.65" />
        <path d="M9.5 6.5a2 2 0 1 1 2-2v2h-2Zm0 1a2 2 0 1 1 0 4h-5a2 2 0 1 1 0-4h5Z" stroke="currentColor" strokeWidth="1.65" />
        <path d="M17.5 9.5a2 2 0 1 1 2 2h-2v-2Zm-1 0a2 2 0 1 1-4 0v-5a2 2 0 1 1 4 0v5Z" stroke="currentColor" strokeWidth="1.65" />
        <path d="M14.5 17.5a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5Z" stroke="currentColor" strokeWidth="1.65" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3 9h18M8 14h8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
