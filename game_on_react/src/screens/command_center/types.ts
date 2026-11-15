export type CrewRole = 'cmd' | 'sci' | 'nav' | 'eng';

export type MapLayer = 'isotopes' | 'spectrum' | 'ions';

export type FolderId = 'alerts' | 'weather' | 'mission' | 'mission_class' | 'conflict';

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

