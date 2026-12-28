'use client';

import { createContext, useContext } from 'react';
import type { WorkspaceActions } from '@/types/workspace';

export const WorkspaceContext = createContext<WorkspaceActions | null>(null);

export function useWorkspace(): WorkspaceActions {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error('WorkspaceShell is required');
  return context;
}
