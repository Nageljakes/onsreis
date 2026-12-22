/** Shared domain types for Sunbloom. */

export type Lang = 'en' | 'af';

/** A bilingual string. */
export interface L10n {
  en: string;
  af: string;
}

/** Keys into the inline SVG library in `components/art/BabySizeArt.tsx`. */
export type ArtKey =
  | 'poppySeed'
  | 'sunflowerSeed'
  | 'pea'
  | 'blueberry'
  | 'raspberry'
  | 'grape'
  | 'strawberry'
  | 'fig'
  | 'lime'
  | 'lemon'
  | 'naartjie'
  | 'apple'
  | 'avocado'
  | 'pomegranate'
  | 'bellPepper'
  | 'mango'
  | 'banana'
  | 'carrot'
  | 'courgette'
  | 'mealie'
  | 'spanspek'
  | 'cauliflower'
  | 'lettuce'
  | 'cucumber'
  | 'brinjal'
  | 'butternut'
  | 'cabbage'
  | 'coconut'
  | 'bananaBunch'
  | 'pineapple'
  | 'chard'
  | 'honeydew'
  | 'papaya'
  | 'leek'
  | 'pumpkin'
  | 'miniWatermelon'
  | 'watermelon';

export type ResearchId =
  | 'folic-acid'
  | 'nausea'
  | 'booking-visit'
  | 'anatomy-scan'
  | 'gdm-ogtt'
  | 'preeclampsia'
  | 'anaemia'
  | 'td-vaccine'
  | 'fetal-movements'
  | 'golden-hour';

export interface WeekData {
  week: number;
  /** Relatable size comparison, e.g. "Sunflower seed" / "Sonneblomsaadjie". */
  size: L10n;
  art: ArtKey;
  /** Average length in cm. Crown–rump until week 19, crown–heel from week 20. */
  lengthCm: number;
  /** Average weight in grams (0 = under 1 g). */
  weightG: number;
  measure: 'crl' | 'ch';
  /** Baby's development this week (2–3 sentences). */
  baby: L10n;
  /** Claudia's body this week (2–3 sentences). */
  body: L10n;
  /** One practical comfort / self-care tip. */
  tip: L10n;
  /** Clinical context referencing WHO / ACOG / RCOG / SA maternal guidelines. */
  clinical: L10n;
  /** Related research library topics. */
  research?: ResearchId[];
}

export type Trimester = 1 | 2 | 3;

export type DatingMethod = 'lmp' | 'edd';
export type ThemePref = 'system' | 'light' | 'dark';

export interface Settings {
  id: 'settings';
  name: string;
  datingMethod: DatingMethod;
  /** ISO date yyyy-mm-dd */
  lmp?: string;
  /** ISO date yyyy-mm-dd */
  edd?: string;
  lang: Lang;
  theme: ThemePref;
  onboarded: boolean;
  waterGoal: number;
  /** Epoch ms of last user settings update. */
  updatedAt?: number;
}

export interface DailyLog {
  /** ISO date yyyy-mm-dd */
  date: string;
  water: number;
  supplements: Record<SupplementId, boolean>;
  /** Caffeine drinks logged today (mg per entry, epoch ms). Optional so older backups still load. */
  caffeine?: { id: string; mg: number; at: number }[];
  /** Sunflower garden mini-game state for this day. Optional so older backups still load. */
  garden?: GardenDay;
}

export type GardenTaskId = 'water' | 'feed' | 'sun' | 'breeze' | 'read' | 'myth' | 'feel';
export type GardenTreatKind = 'note' | 'fact' | 'visitor';

export interface GardenDay {
  /** Tasks ticked by in-app actions or taps (water/feed/feel are also derived from logs). */
  done?: GardenTaskId[];
  /** Set the first time the app is opened on this day. */
  visited?: boolean;
  /** The daily treat once it has been unwrapped. */
  treat?: { kind: GardenTreatKind; id: string };
}

export type SupplementId = 'folic' | 'iron' | 'calcium' | 'vitd';

export type Mood = 1 | 2 | 3 | 4 | 5;
export type SymptomId = 'nausea' | 'heartburn' | 'backache' | 'swelling' | 'cravings' | 'fatigue' | 'headache' | 'insomnia';

export interface VitalsEntry {
  id: string;
  /** ISO datetime */
  at: string;
  weightKg?: number;
  systolic?: number;
  diastolic?: number;
  mood?: Mood;
  energy?: Mood;
  symptoms: SymptomId[];
  notes?: string;
}

export interface KickSession {
  id: string;
  startedAt: string;
  endedAt: string;
  kicks: number;
  durationSec: number;
}

export interface Contraction {
  id: string;
  /** epoch ms */
  start: number;
  /** epoch ms */
  end: number;
}

export interface Appointment {
  id: string;
  /** ISO datetime local (yyyy-mm-ddThh:mm) */
  at: string;
  title: string;
  place?: string;
  notes?: string;
  done: boolean;
}

export interface Question {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
  /** Optional group heading, e.g. "Mom", "Baby". */
  group?: string;
}

export interface Checklist {
  id: string;
  title: L10n;
  items: ChecklistItem[];
}

export interface MilestoneState {
  id: string;
  done: boolean;
  date?: string;
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  phone?: string;
  notes?: string;
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  /** Pregnancy week/day at time of writing (null if no dates set). */
  week: number | null;
  day: number | null;
  title?: string;
  prompt?: string;
  body: string;
  photoIds: string[];
}

export interface Photo {
  id: string;
  createdAt: string;
  blob: Blob;
  width: number;
  height: number;
  kind: 'bump' | 'sonar' | 'other';
  week: number | null;
  caption?: string;
  entryId?: string;
}
