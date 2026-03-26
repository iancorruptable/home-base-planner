import { useRef, useState } from 'react';
import { Upload, X, FileText } from 'lucide-react';
import { cn } from '../../utils/cn';
import { isImageMimeType } from '../../utils/blobHelpers';

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  className?: string;
  compact?: boolean;
}

export function FileUpload({ onFilesSelected, className, compact }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onFilesSelected(files);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length) onFilesSelected(files);
    if (inputRef.current) inputRef.current.value = '';
  }

  if (compact) {
    return (
      <button
        onClick={() => inputRef.current?.click()}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium',
          'text-text-muted hover:text-text-secondary hover:bg-surface-alt border border-border-light transition-colors',
          className
        )}
      >
        <Upload size={12} />
        Attach file
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleChange}
        />
      </button>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        'flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed cursor-pointer transition-all',
        dragOver
          ? 'border-accent bg-accent-light/20'
          : 'border-border-light hover:border-accent-light hover:bg-surface-alt/50',
        className
      )}
    >
      <Upload size={20} className="text-text-muted" />
      <p className="text-sm text-text-muted">
        Drop files here or <span className="text-accent font-medium">browse</span>
      </p>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}

interface AttachmentPreviewProps {
  fileName: string;
  mimeType: string;
  blobUrl?: string;
  onRemove?: () => void;
  onOpen?: () => void;
}

export function AttachmentPreview({ fileName, mimeType, blobUrl, onRemove, onOpen }: AttachmentPreviewProps) {
  const isImage = isImageMimeType(mimeType);

  return (
    <div className="relative group flex items-center gap-2 p-2 rounded-lg bg-surface-alt/50 border border-border-light hover:border-accent-light transition-colors">
      {isImage && blobUrl ? (
        <img
          src={blobUrl}
          alt={fileName}
          className="w-10 h-10 rounded-md object-cover cursor-pointer"
          onClick={onOpen}
        />
      ) : (
        <div
          className="w-10 h-10 rounded-md bg-accent-light/30 flex items-center justify-center cursor-pointer"
          onClick={onOpen}
        >
          <FileText size={16} className="text-accent" />
        </div>
      )}
      <span
        className="text-xs text-text-secondary truncate max-w-[120px] cursor-pointer"
        onClick={onOpen}
      >
        {fileName}
      </span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-auto p-1 rounded-md text-text-muted hover:text-[#E47575] hover:bg-[#E47575]/10 opacity-0 group-hover:opacity-100 transition-all"
        >
          <X size={12} />
        </button>
      )}
    </div>
  );
}
