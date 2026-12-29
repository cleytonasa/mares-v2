import { useEffect, useState, useCallback } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface NavigatorWithWebInstall extends Navigator {
  install?: (options?: { manifest?: string; manifestId?: string }) => Promise<void>;
  standalone?: boolean;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [supportsWebInstallApi, setSupportsWebInstallApi] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  useEffect(() => {
    const nav = window.navigator as NavigatorWithWebInstall;

    // Detect if already running as an installed PWA
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: window-controls-overlay)').matches ||
      nav.standalone === true;
    setIsInstalled(isStandalone);

    // Detect iOS Safari / WebKit
    const userAgent = nav.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    // Detect Web Install API (Edge / Chromium 158+: navigator.install)
    const hasWebInstall = typeof nav.install === 'function';
    setSupportsWebInstallApi(hasWebInstall);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = useCallback(async (): Promise<'installed' | 'dismissed' | 'unavailable'> => {
    const nav = window.navigator as NavigatorWithWebInstall;
    setIsInstalling(true);

    try {
      // 1. Prefer Web Install API (navigator.install) when supported (Edge / Chromium)
      if (typeof nav.install === 'function') {
        try {
          await nav.install();
          setIsInstalled(true);
          setDeferredPrompt(null);
          return 'installed';
        } catch (err: unknown) {
          const errorName = err instanceof Error ? err.name : '';
          if (errorName === 'AbortError') {
            return 'dismissed';
          }
          // Fall through to beforeinstallprompt if Web Install API is blocked or unavailable
        }
      }

      // 2. Fallback to standard beforeinstallprompt flow
      if (deferredPrompt) {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setDeferredPrompt(null);
          return 'installed';
        }
        return 'dismissed';
      }

      return 'unavailable';
    } finally {
      setIsInstalling(false);
    }
  }, [deferredPrompt]);

  return {
    isInstallable: supportsWebInstallApi || Boolean(deferredPrompt),
    supportsWebInstallApi,
    isInstalled,
    isIOS,
    isInstalling,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
