import type { ContentSection } from './site-contract';

export const PLATFORM_WORKFLOW_COPY: Record<string, string> = {
  eyebrow: 'CONNECTED FROM PLAN TO RECORD',
  heading: 'Manage the complete flight lifecycle from planning to reporting.',
  body: 'Operational information created during scheduling continues through aircraft coordination, crew planning, dispatch activities, flight execution and reporting.',
  selectStage: 'Select stage',
  stageCounter: 'WORKFLOW STAGE {current} OF {total}',
};

export const SCHEDULING_WORKFLOW_COPY: Record<string, string> = {
  heading: 'The schedule is the beginning of the operational workflow—not the end of it.',
  body: 'Published schedules provide the foundation for trip preparation, aircraft coordination, crew planning, dispatch activities and operational flight records.',
  dispatchLink: 'Explore Operations & Dispatch',
};

export function workflowText(section: ContentSection | undefined, fallback: Record<string, string>, key: string) {
  const updated = section?.fields[key];
  return typeof updated === 'string' ? updated : fallback[key];
}
