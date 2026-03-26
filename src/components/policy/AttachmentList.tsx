import { useMemo, useEffect } from 'react';
import { AttachmentPreview } from '../shared/FileUpload';
import { createObjectUrl, revokeObjectUrl } from '../../utils/blobHelpers';
import type { FileAttachment } from '../../types';

interface AttachmentListProps {
  attachments: FileAttachment[];
  onRemove: (id: string) => void;
}

export function AttachmentList({ attachments, onRemove }: AttachmentListProps) {
  const blobUrls = useMemo(() => {
    const urls: Record<string, string> = {};
    for (const a of attachments) {
      urls[a.id] = createObjectUrl(a.blob);
    }
    return urls;
  }, [attachments]);

  useEffect(() => {
    return () => {
      Object.values(blobUrls).forEach(revokeObjectUrl);
    };
  }, [blobUrls]);

  if (attachments.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
        Attachments
      </h4>
      <div className="flex flex-wrap gap-2">
        {attachments.map((a) => (
          <AttachmentPreview
            key={a.id}
            fileName={a.fileName}
            mimeType={a.mimeType}
            blobUrl={blobUrls[a.id]}
            onRemove={() => onRemove(a.id)}
            onOpen={() => {
              const url = blobUrls[a.id];
              if (url) window.open(url, '_blank');
            }}
          />
        ))}
      </div>
    </div>
  );
}
