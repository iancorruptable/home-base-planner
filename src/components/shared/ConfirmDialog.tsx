import { DetailModal } from './DetailModal';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
}

export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmLabel = 'Delete' }: ConfirmDialogProps) {
  return (
    <DetailModal isOpen={isOpen} onClose={onClose} title={title} width="max-w-sm">
      <p className="text-text-secondary text-sm mb-6">{message}</p>
      <div className="flex justify-end gap-2">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-surface-alt transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-[#E47575] text-white hover:bg-[#D25959] transition-colors"
        >
          {confirmLabel}
        </button>
      </div>
    </DetailModal>
  );
}
