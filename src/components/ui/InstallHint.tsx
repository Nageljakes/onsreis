import { useEffect, useState } from 'react';
import { AlertTriangle, Share, Smartphone, X } from 'lucide-react';
import { getDB } from '../../db/db';
import { useSettings } from '../../state/SettingsContext';
import { IconButton } from './index';

const DISMISS_KEY = 'sunbloom-install-hint-v1';

const COPY = {
  blockedTitle: {
    en: 'Private or restricted browser detected',
    af: 'Privaat of beperkte blaaier bespeur',
  },
  blockedBody: {
    en: 'Journal entries, bump photos and logs cannot stay saved in Private Browsing or an in-app preview. Open this link in normal Safari, then tap Share → Add to Home Screen.',
    af: 'Joernaalinskrywings, foto’s en rekords bly nie gestoor in Privaat Blaai of ’n kletsvoorskou nie. Maak die skakel in gewone Safari oop en tik Deel → Voeg by Tuisskerm.',
  },
  inAppTitle: {
    en: 'Open in Safari & save to Home Screen',
    af: 'Maak in Safari oop & stoor op Tuisskerm',
  },
  inAppBody: {
    en: 'Tap the Safari compass icon first (not Private mode), then tap Share → Add to Home Screen and open Sunbloom from your sunflower icon so photos & notes stay saved.',
    af: 'Tik eers die Safari-kompasikoon (nie Privaat-modus nie), tik dan Deel → Voeg by Tuisskerm en maak Sunbloom van jou sonneblom-ikoon oop sodat foto’s & notas gestoor bly.',
  },
  safariTitle: {
    en: 'Add Sunbloom to your iPhone Home Screen',
    af: 'Voeg Sunbloom by jou iPhone-tuisskerm',
  },
  safariBody: {
    en: 'Make sure Safari isn’t in Private mode, tap Share → Add to Home Screen, and open from the sunflower icon so your journal, photos & logs stay saved offline.',
    af: 'Maak seker Safari is nie in Privaat-modus nie, tik Deel → Voeg by Tuisskerm, en maak van die sonneblom-ikoon oop sodat jou joernaal, foto’s & rekords aanlyn en vanlyn gestoor bly.',
  },
  dismiss: {
    en: 'Dismiss tip',
    af: 'Maak wenk toe',
  },
};

function detectEnv(): { isIOS: boolean; isInApp: boolean; isStandalone: boolean; canWriteLocal: boolean } {
  if (typeof window === 'undefined') {
    return { isIOS: false, isInApp: false, isStandalone: false, canWriteLocal: true };
  }
  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInApp = /WhatsApp|FBAN|FBAV|Instagram|Messenger|Line\//i.test(ua);
  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;

  let canWriteLocal = true;
  try {
    const probe = '__sunbloom_probe__';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
  } catch {
    canWriteLocal = false;
  }
  return { isIOS, isInApp, isStandalone, canWriteLocal };
}

export function InstallHint() {
  const { L } = useSettings();
  const [env] = useState(detectEnv);
  const [storageBlocked, setStorageBlocked] = useState(!env.canWriteLocal);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    let alive = true;
    getDB().catch(() => {
      if (alive) setStorageBlocked(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (storageBlocked) {
    return (
      <section role="alert" className="card flex items-start gap-3 border-danger/35 bg-danger-soft p-4">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
        <div className="min-w-0 flex-1 text-sm">
          <p className="font-bold text-danger">{L(COPY.blockedTitle)}</p>
          <p className="mt-1 leading-relaxed text-ink">{L(COPY.blockedBody)}</p>
        </div>
      </section>
    );
  }

  if (!env.isIOS || env.isStandalone || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <section className="card flex items-start gap-3 border-gold/40 bg-gold-soft/75 p-4">
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-gold-bright text-on-gold">
        {env.isInApp ? <Smartphone className="size-5" aria-hidden="true" /> : <Share className="size-5" aria-hidden="true" />}
      </span>
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-bold">{L(env.isInApp ? COPY.inAppTitle : COPY.safariTitle)}</p>
        <p className="mt-1 leading-relaxed text-muted">{L(env.isInApp ? COPY.inAppBody : COPY.safariBody)}</p>
      </div>
      <IconButton label={L(COPY.dismiss)} onClick={dismiss} className="-mt-1 -mr-2 size-10">
        <X className="size-4" />
      </IconButton>
    </section>
  );
}
