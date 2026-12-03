import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT_ID } from '../config/seo';

interface AdSenseSlotProps {
  slotId: string;
  consentStatus: 'all' | 'essential' | null;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({ slotId, consentStatus }) => {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (consentStatus !== 'all' || pushedRef.current) return;
    try {
      pushedRef.current = true;
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors in offline/preview contexts
    }
  }, [consentStatus]);

  return (
    <aside
      aria-label="Advertisement"
      className="no-print w-full min-h-[108px] rounded-xl border border-slate-200 bg-white flex items-center justify-center overflow-hidden px-4 py-3"
    >
      {/* Reserved Google AdSense Block (min-height prevents CLS) */}
      <ins
        className="adsbygoogle block w-full min-h-[90px]"
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format="horizontal"
        data-full-width-responsive="true"
      />
    </aside>
  );
};
