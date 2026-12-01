import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, AlertCircle } from 'lucide-react';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT_ID = 'knx-cf-turnstile-script';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export function getTurnstileSiteKey(): string {
  const raw = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) || '';
  return raw.trim();
}

export function isTurnstileConfigured(): boolean {
  return getTurnstileSiteKey().length > 0;
}

interface TurnstileWidgetProps {
  onTokenChange: (token: string) => void;
  resetSignal?: number;
  theme?: 'light' | 'dark' | 'auto';
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({
  onTokenChange,
  resetSignal = 0,
  theme = 'light',
}) => {
  const siteKey = getTurnstileSiteKey();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const onTokenChangeRef = useRef(onTokenChange);
  onTokenChangeRef.current = onTokenChange;

  const [widgetState, setWidgetState] = useState<'loading' | 'ready' | 'verified' | 'error'>(
    'loading'
  );

  useEffect(() => {
    if (!siteKey) return;

    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        widgetIdRef.current = null;
      }

      setWidgetState('ready');
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme,
        callback: (token: string) => {
          setWidgetState('verified');
          onTokenChangeRef.current(token);
        },
        'expired-callback': () => {
          setWidgetState('ready');
          onTokenChangeRef.current('');
        },
        'error-callback': () => {
          setWidgetState('error');
          onTokenChangeRef.current('');
        },
      });
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      let script = document.getElementById(TURNSTILE_SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = TURNSTILE_SCRIPT_ID;
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const handleLoad = () => mountWidget();
      const handleError = () => {
        if (!cancelled) {
          setWidgetState('error');
          onTokenChangeRef.current('');
        }
      };

      script.addEventListener('load', handleLoad);
      script.addEventListener('error', handleError);

      return () => {
        cancelled = true;
        script?.removeEventListener('load', handleLoad);
        script?.removeEventListener('error', handleError);
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup errors
          }
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors
        }
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, theme]);

  useEffect(() => {
    if (!siteKey || resetSignal === 0) return;
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
        setWidgetState('ready');
        onTokenChangeRef.current('');
      } catch {
        // Ignore reset errors
      }
    }
  }, [resetSignal, siteKey]);

  if (!siteKey) {
    return null;
  }

  return (
    <div className="space-y-2 rounded-lg border border-slate-200 bg-[#F4F7FA]/70 p-3.5">
      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#101B2D]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#176B87] shrink-0" />
          <span>Human Verification</span>
        </span>
        {widgetState === 'verified' && (
          <span className="font-mono text-[11px] font-medium text-[#176B87]">Verified</span>
        )}
      </div>

      <div ref={containerRef} className="min-h-[65px]" />

      {widgetState === 'error' && (
        <p className="flex items-center gap-1.5 text-xs text-red-700" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>Verification widget could not load. Please reload or email contact@karnexus.com.</span>
        </p>
      )}
    </div>
  );
};
