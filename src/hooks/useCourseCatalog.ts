'use client';

import { useEffect, useState } from 'react';
import { initialCatalog, readCatalog, writeCatalog } from '@/mocks/courseCatalog';
import type { CourseCatalog } from '@/types/courseCatalog';

export function useCourseCatalog() {
  const [catalog, setCatalog] = useState<CourseCatalog>(initialCatalog);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => setCatalog(readCatalog());
    sync(); setReady(true);
    window.addEventListener('course-catalog-changed', sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener('course-catalog-changed', sync); window.removeEventListener('storage', sync); };
  }, []);
  function updateCatalog(change: (current: CourseCatalog) => CourseCatalog) {
    const next = change(readCatalog());
    writeCatalog(next);
    setCatalog(next);
  }
  return { catalog, updateCatalog, ready };
}
