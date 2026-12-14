import type {ProjectRecord} from '../types/project';

export type PlatformFilter = 'all' | 'mobile' | 'desktop' | 'backend' | 'hardware';

export const PLATFORM_OPTIONS: {id: PlatformFilter; label: string; keywords: string[]}[] = [
  {id: 'all', label: 'All Platforms', keywords: []},
  {
    id: 'mobile',
    label: 'Mobile / Android',
    keywords: ['kotlin', 'jetpack compose', 'android', 'flutter', 'swift', 'ios'],
  },
  {
    id: 'desktop',
    label: 'Desktop / Host',
    keywords: ['python', 'opencv', 'customtkinter', 'electron', 'qt', 'c++'],
  },
  {
    id: 'backend',
    label: 'Backend / Network',
    keywords: ['node.js', 'express', 'websockets', 'webrtc', 'rest', 'typescript', 'fastapi'],
  },
  {
    id: 'hardware',
    label: 'Hardware / Embedded',
    keywords: ['grbl', 'serial', 'embedded', 'arduino', 'stm32', 'esp32', 'pcb', 'fpga'],
  },
];

export function matchesPlatform(project: ProjectRecord, platform: PlatformFilter): boolean {
  if (platform === 'all') return true;
  const option = PLATFORM_OPTIONS.find((opt) => opt.id === platform);
  if (!option) return true;
  const techHaystack = [
    ...project.technologies,
    project.tagline,
    project.shortDescription,
  ]
    .join(' ')
    .toLowerCase();
  return option.keywords.some((kw) => techHaystack.includes(kw));
}

/** Order used to pick ONE label for a project (a project can match several platforms). */
const BADGE_PRIORITY: PlatformFilter[] = ['hardware', 'mobile', 'backend', 'desktop'];

/** Short category label for badges, e.g. "Hardware / Embedded". */
export function getPrimaryPlatformLabel(project: ProjectRecord): string {
  for (const id of BADGE_PRIORITY) {
    if (matchesPlatform(project, id)) {
      return PLATFORM_OPTIONS.find((opt) => opt.id === id)?.label ?? 'Engineering';
    }
  }
  return 'Engineering';
}
