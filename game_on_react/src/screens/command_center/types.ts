export type CrewRole = 'cmd' | 'sci' | 'nav' | 'eng';

export type MapLayer = 'isotopes' | 'spectrum' | 'ions';

export type FolderId = 'alerts' | 'weather' | 'mission' | 'mission_progress' | 'conflict';

export type SciPriorityId = 'accuracy' | 'compact' | 'balance';

export interface ResourceDetailItem {
  label: string;
  value: string;
  color?: string;
}

export interface ResourceItem {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  isPositive?: boolean;
  isWarning?: boolean;
  themeColor: string;
  popoverTitle: string;
  popoverDetails: ResourceDetailItem[];
  popoverNote?: string;
}

export interface CrewMember {
  id: CrewRole;
  number: string;
  name: string;
  title: string;
  badge: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  quote: string;
  resources: ResourceItem[];
}

export interface MapProbeTelemetry {
  windSpeed: string;
  turbulence: string;
  windShear: string;
  ionDensity: string;
}

export interface EquipmentSpec {
  id: string;
  category: 'payload' | 'satellite' | 'rocket';
  priorityId?: SciPriorityId;
  name: string;
  code: string;
  summary: string;
  details: string;
  massKg: number;
  volumeU: string;
  powerW: number;
  researchQuality: number;
  costCr: number;
  orbitSpec?: string;
}

export interface AlertReport {
  id: string;
  senderRole: 'SCI' | 'ENG' | 'NAV';
  senderName: string;
  time: string;
  title: string;
  subtitle: string;
  priorityLabel: string;
  spec: EquipmentSpec;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface CrewTaskState {
  isWorking: boolean;
  label: string;
  remainingSec: number;
  totalSec: number;
}
