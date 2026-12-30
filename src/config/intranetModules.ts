import schema from './intranetSchema.json';
import fieldMap from './intranetFields.json';

export type IntranetKind = 'board' | 'statistics' | 'dashboard' | 'form' | 'sort' | 'settings' | 'profile' | 'activity' | 'hierarchy' | 'gallery' | 'timeline' | 'list' | 'files';
export interface IntranetField { name: string; label: string; type: string }
export interface IntranetModule { slug: string; title: string; group: string; source: string; kind: IntranetKind; columns: string[]; fields: IntranetField[] }

const fields = fieldMap as Record<string, IntranetField[]>;
export const intranetModules: IntranetModule[] = schema.map(item => ({ ...item, kind: item.kind as IntranetKind, fields: fields[item.slug] ?? [] }));
export const intranetModule = (slug: string) => intranetModules.find(item => item.slug === slug);

export const collectionFor = (slug: string): string => ({
  'member-add': 'member', 'member-quit': 'member', 'member-birthday': 'member',
  'design-menu-add': 'design-menu', 'design-menu-sort': 'design-menu',
  'op-menu-add': 'op-menu', 'op-link-add': 'op-menu', 'op-menu-sort': 'op-menu',
  'page-add': 'page', 'history-add': 'history', 'facility-add': 'facility',
  'jboard-add': 'jboard', 'banner-add': 'banner', 'banner-sort': 'banner',
  'popup-add': 'popup',
}[slug] ?? slug);

export const createPageFor = (slug: string): string | undefined => ({
  member: 'member-add', 'design-menu': 'design-menu-add', 'op-menu': 'op-menu-add',
  page: 'page-add', history: 'history-add', facility: 'facility-add', jboard: 'jboard-add',
  banner: 'banner-add', popup: 'popup-add',
}[slug]);
