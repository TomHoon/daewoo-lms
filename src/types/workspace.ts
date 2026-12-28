export type Area = 'intranet' | 'student';

export interface WorkspaceModal {
  title: string;
  description: string;
  kind?: 'request' | 'list';
}

export interface WorkspaceActions {
  openModal: (modal: WorkspaceModal) => void;
  showToast: (message: string) => void;
}
