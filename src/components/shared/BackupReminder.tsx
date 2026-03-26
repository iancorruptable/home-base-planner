import { useState, useEffect } from 'react';
import { Shield, X, Download } from 'lucide-react';
import { exportBackup } from '../../utils/backup';

const REMINDER_KEY = 'jeliza-backup-reminders';
const REMINDER_INTERVAL_MS = 4 * 60 * 60 * 1000; // Every 4 hours (at least twice per 8-hour day)

function getLastReminder(): number {
  try {
    return parseInt(localStorage.getItem(REMINDER_KEY) ?? '0', 10);
  } catch {
    return 0;
  }
}

function setLastReminder() {
  localStorage.setItem(REMINDER_KEY, Date.now().toString());
}

export function BackupReminder() {
  const [visible, setVisible] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    function checkReminder() {
      const last = getLastReminder();
      const now = Date.now();
      if (now - last > REMINDER_INTERVAL_MS) {
        setVisible(true);
      }
    }

    // Check after a short delay so the UI loads first
    const initialCheck = setTimeout(checkReminder, 3000);

    // Also check periodically while the app is open
    const interval = setInterval(checkReminder, 30 * 60 * 1000); // Re-check every 30 min

    return () => {
      clearTimeout(initialCheck);
      clearInterval(interval);
    };
  }, []);

  function dismiss() {
    setLastReminder();
    setVisible(false);
  }

  async function handleBackupNow() {
    setExporting(true);
    try {
      await exportBackup();
      setLastReminder();
      setVisible(false);
    } catch {
      // Silently fail
    } finally {
      setExporting(false);
    }
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[150] animate-slide-up">
      <div className="bg-white rounded-xl shadow-xl border border-accent-light/50 p-4 w-[320px]">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-accent-light/30 shrink-0">
            <Shield size={18} className="text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-text-primary mb-1">
              Time to back up!
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed mb-3">
              It's been a while since your last backup. Export your planner data to keep it safe.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleBackupNow}
                disabled={exporting}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-accent text-white hover:bg-accent/85 transition-colors disabled:opacity-50"
              >
                <Download size={12} />
                {exporting ? 'Saving...' : 'Backup Now'}
              </button>
              <button
                onClick={dismiss}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-text-muted hover:text-text-secondary hover:bg-surface-alt transition-colors"
              >
                Remind later
              </button>
            </div>
          </div>
          <button
            onClick={dismiss}
            className="shrink-0 p-1 rounded-md text-text-muted hover:text-text-secondary hover:bg-surface-alt transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>
      <style>{`
        @keyframes slide-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
    </div>
  );
}
