import React, { useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInstalling, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Hide automatically when already running as an installed PWA
  if (isInstalled) {
    return null;
  }

  // Direct native install via Web Install API (navigator.install) or beforeinstallprompt
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        disabled={isInstalling}
        className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-cyan-500/70 bg-cyan-950/80 text-cyan-200 hover:bg-cyan-900 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm cursor-pointer disabled:opacity-60"
        title="Instalar aplicativo no dispositivo (Web Install)"
      >
        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0" />
        <span className="hidden sm:inline">{isInstalling ? 'Instalando...' : 'Instalar App'}</span>
      </button>
    );
  }

  // iOS Safari guided install flow (WebKit does not support navigator.install / beforeinstallprompt)
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg border border-cyan-500/60 bg-cyan-950/70 text-cyan-200 hover:bg-cyan-900 text-xs font-semibold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
          title="Instalar no iPhone ou iPad"
        >
          <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0" />
          <span className="hidden sm:inline">Instalar App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 p-5 shadow-2xl text-slate-100">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-cyan-400" />
                  Instalar no iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-3 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold shrink-0">1</span>
                  <span>
                    Toque no botão <strong className="text-white inline-flex items-center gap-1">Compartilhar <Share className="w-3 h-3 inline text-cyan-400" /></strong> na barra do Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold shrink-0">2</span>
                  <span>
                    Role para baixo e toque em <strong className="text-white">Adicionar à Tela de Início</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold shrink-0">3</span>
                  <span>
                    Confirme tocando em <strong className="text-white">Adicionar</strong> no canto superior direito.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-xl bg-cyan-600 hover:bg-cyan-500 py-2 text-xs font-bold text-white transition cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-950/95 border border-amber-500/60 px-3 py-2 text-xs font-semibold text-amber-200 shadow-xl backdrop-blur-sm">
      <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
      <span>Modo Offline — usando dados em cache</span>
    </div>
  );
};
