export type ParentType = 'calendarEntry' | 'policySection' | 'caseConferenceRow' | 'meetingNote' | 'savedEmail';

export interface FileAttachment {
  id: string;
  parentId: string;
  parentType: ParentType;
  fileName: string;
  mimeType: string;
  blob: Blob;
  createdAt: string;
}
