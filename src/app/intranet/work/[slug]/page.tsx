import { notFound } from 'next/navigation';
import { intranetModule, intranetModules } from '@/config/intranetModules';
import { IntranetBoardPage } from '@/components/intranet/IntranetBoardPage';
import { IntranetCollectionPage } from '@/components/intranet/IntranetCollectionPage';
import { IntranetFormPage } from '@/components/intranet/IntranetFormPage';
import { IntranetSettingsPage } from '@/components/intranet/IntranetSettingsPage';
import { IntranetLogPage } from '@/components/intranet/IntranetLogPage';
import { IntranetFilesPage } from '@/components/intranet/IntranetFilesPage';
import { IntranetMessagesPage } from '@/components/intranet/IntranetMessagesPage';

export function generateStaticParams() { return intranetModules.map(module => ({ slug: module.slug })); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = intranetModule(slug);
  if (!module) notFound();
  if (module.kind === 'board') return <IntranetBoardPage module={module} />;
  if (module.kind === 'settings') return <IntranetSettingsPage module={module} />;
  if (module.kind === 'form') return <IntranetFormPage module={module} />;
  if (module.kind === 'statistics' || module.kind === 'dashboard') return <IntranetLogPage module={module} />;
  if (module.kind === 'files') return <IntranetFilesPage module={module} />;
  if (module.slug === 'sms-list') return <IntranetMessagesPage module={module} />;
  return <IntranetCollectionPage module={module} />;
}
