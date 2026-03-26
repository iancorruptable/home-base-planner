import { useState, useRef } from 'react';
import { Download, Upload, Shield, X, Check } from 'lucide-react';
import { exportBackup, importBackup } from '../../utils/backup';
import { cn } from '../../utils/cn';

interface BackupRestoreProps {
  className?: string;
}

export function BackupRestore({ className }: BackupRestoreProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [importing, setImporting] = useState(false);
  const [exporting, setExporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  async function handleExport() {
    setExporting(true);
    try {
      await exportBackup();
      setStatus({ type: 'success', message: 'Backup downloaded!' });
    } catch {
      setStatus({ type: 'error', message: 'Export failed.' });
    } finally {
      setExporting(false);
      setTimeout(() => setStatus(null), 3000);
    }
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    const result = await importBackup(file);
    setStatus({ type: result.success ? 'success' : 'error', message: result.message });
    setImporting(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (result.success) {
      setTimeout(() => {
        setStatus(null);
        setShowMenu(false);
        window.location.reload();
      }, 1500);
    } else {
      setTimeout(() => setStatus(null), 4000);
    }
  }

  return (
    <div ref={menuRef} className={cn('relative', className)}>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-accent hover:text-text-primary hover:bg-accent-light/30 border border-accent-light/50 transition-all"
        title="Backup & Restore"
      >
        <Shield size={14} />
        Backup
      </button>

      {showMenu && (
        <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl border border-border-light p-4 z-50 w-[300px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-text-primary">Backup & Restore</h3>
            <button
              onClick={() => setShowMenu(false)}
              className="p-1 rounded-md text-text-muted hover:text-text-secondary hover:bg-surface-alt"
            >
              <X size={14} />
            </button>
          </div>

          <p className="text-xs text-text-secondary mb-4">
            Export your entire planner to a file, or restore from a previous backup. This includes all tabs, entries, notes, and attachments.
          </p>

          <div className="space-y-2">
            <button
              onClick={handleExport}
              disabled={exporting}
              className="flex items-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent/85 transition-colors disabled:opacity-50"
            >
              <Download size={16} />
              {exporting ? 'Exporting...' : 'Export Backup'}
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
              className="flex items-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-medium border-2 border-dashed border-accent-light text-accent hover:bg-accent-light/15 transition-colors disabled:opacity-50"
            >
              <Upload size={16} />
              {importing ? 'Restoring...' : 'Restore from Backup'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />

            <p className="text-[10px] text-text-muted mt-2 leading-relaxed">
              ⚠️ Restoring will replace all current data with the backup contents.
            </p>
          </div>

          {/* Status toast */}
          {status && (
            <div
              className={cn(
                'mt-3 flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium',
                status.type === 'success'
                  ? 'bg-[#B5C6A3]/20 text-[#8F9B67]'
                  : 'bg-[#E47575]/10 text-[#D25959]'
              )}
            >
              {status.type === 'success' ? <Check size={14} /> : <X size={14} />}
              {status.message}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
