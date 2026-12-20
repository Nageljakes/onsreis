import type { L10n } from '../types';

export type FacilityCategory = 'clinic' | 'hospital' | 'private' | 'national';

export interface Phone {
  /** Display form, e.g. "012 358 1787" */
  label: string;
  /** Optional sub-label, e.g. "Maternity" */
  note?: L10n;
  kind?: 'tel' | 'ussd' | 'whatsapp';
}

export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  region?: string;
  address?: string;
  /** Query used for Google Maps; defaults to name + address. */
  mapQuery?: string;
  phones: Phone[];
  hours?: L10n;
  note?: L10n;
}

const H_WEEK_SAT: L10n = { en: 'Mon–Fri 07:30–16:00 · Sat 08:00–13:00', af: 'Ma–Vr 07:30–16:00 · Sa 08:00–13:00' };
const H_WEEK: L10n = { en: 'Mon–Fri 07:30–16:00', af: 'Ma–Vr 07:30–16:00' };
const H_24: L10n = { en: 'Maternity & emergency 24 hours', af: 'Kraam & nood 24 uur' };

export const FACILITIES: Facility[] = [
  // ---------------- Tshwane municipal clinics ----------------
  {
    id: 'hercules',
    name: 'Hercules Clinic',
    category: 'clinic',
    region: 'Region 3 · near Daspoort',
    address: 'Cnr Taljaard & Ribbon St, Hercules, Pretoria',
    phones: [{ label: '012 358 1787' }, { label: '012 358 1784' }],
    hours: H_WEEK_SAT,
  },
  {
    id: 'danville',
    name: 'Danville Clinic',
    category: 'clinic',
    region: 'Region 3',
    address: '10 Trans Oranje Rd, Danville, Pretoria',
    phones: [{ label: '012 358 7418' }],
    hours: H_WEEK_SAT,
  },
  {
    id: 'folang',
    name: 'Folang Clinic',
    category: 'clinic',
    region: 'Region 3',
    address: "157 Es'kia Mphahlele Dr, Pretoria",
    phones: [{ label: '012 358 0274' }],
    hours: H_WEEK,
  },
  {
    id: 'ff-ribeiro',
    name: 'FF Ribeiro Clinic',
    category: 'clinic',
    region: 'Region 3 · CBD',
    address: 'Cnr Madiba & Sisulu St, Pretoria Central',
    phones: [{ label: '012 358 8756' }],
    hours: H_WEEK_SAT,
  },
  {
    id: 'doornpoort',
    name: 'Doornpoort Clinic',
    category: 'clinic',
    region: 'Region 2',
    address: 'Cnr Dr van der Merwe & Cottonwood St, Doornpoort',
    phones: [{ label: '012 358 5300' }],
    hours: H_WEEK,
  },
  {
    id: 'karenpark',
    name: 'Karenpark Clinic',
    category: 'clinic',
    region: 'Region 1',
    address: 'Cnr Heinrich Ave & 1st Ave, Karenpark',
    phones: [{ label: '012 358 9555' }],
    hours: H_WEEK_SAT,
  },
  {
    id: 'east-lynne',
    name: 'East Lynne Clinic',
    category: 'clinic',
    region: 'Region 5',
    address: 'Pieter Crynauw Centre, Cnr Meeu & Stegmann St, East Lynne',
    phones: [{ label: '012 358 6699' }],
    hours: H_WEEK,
  },
  {
    id: 'lyttelton',
    name: 'Lyttelton Clinic',
    category: 'clinic',
    region: 'Region 4',
    address: 'Cnr Basden & Rabie St (Clifton Ave entrance), Centurion',
    phones: [{ label: '012 358 1678' }],
    hours: H_WEEK,
  },

  // ---------------- Public referral hospitals ----------------
  {
    id: 'pretoria-west',
    name: 'Pretoria West District Hospital',
    category: 'hospital',
    address: 'Transoranje Rd, Pretoria West',
    phones: [],
    note: {
      en: 'Public district maternity & referral unit. Access is usually via referral from your clinic.',
      af: 'Openbare distrik-kraam- en verwysingseenheid. Toegang is gewoonlik deur verwysing van jou kliniek.',
    },
  },
  {
    id: 'steve-biko',
    name: 'Steve Biko Academic Hospital',
    category: 'hospital',
    address: 'Steve Biko & Malan St, Capital Park, Pretoria',
    phones: [{ label: '012 354 1000', note: { en: 'Switchboard', af: 'Skakelbord' } }, { label: '012 354 2368', note: { en: 'Obstetrics', af: 'Verloskunde' } }],
    hours: H_24,
    note: {
      en: 'Public tertiary hospital with a Maternal-Fetal Medicine unit — high-risk & specialist referral.',
      af: 'Openbare tersiêre hospitaal met ’n Moeder-Fetale Geneeskunde-eenheid — hoërisiko- & spesialisverwysing.',
    },
  },
  {
    id: 'kalafong',
    name: 'Kalafong Provincial Tertiary Hospital',
    category: 'hospital',
    address: 'Kalafong Rd, Atteridgeville, Pretoria',
    phones: [{ label: '012 318 6814' }],
    hours: H_24,
    note: {
      en: 'Tertiary maternity & neonatal care via referral.',
      af: 'Tersiêre kraam- en neonatale sorg deur verwysing.',
    },
  },
  {
    id: 'tshwane-district',
    name: 'Tshwane District Hospital',
    category: 'hospital',
    address: 'Dr Savage Rd, Prinshof, Pretoria',
    phones: [],
    note: {
      en: 'Public district facility next to Steve Biko Academic Hospital.',
      af: 'Openbare distriksfasiliteit langs Steve Biko Akademiese Hospitaal.',
    },
  },

  // ---------------- Private & midwife ----------------
  {
    id: 'midwives-exclusive',
    name: 'Midwives Exclusive — Rietondale Birth House',
    category: 'private',
    address: '38 Belrene St, Rietondale, Pretoria',
    phones: [{ label: '012 329 3865' }],
    note: {
      en: 'Midwife-led antenatal care and birth house.',
      af: 'Vroedvrou-geleide voorgeboortesorg en geboortehuis.',
    },
  },
  {
    id: 'femina',
    name: 'Netcare Femina Hospital',
    category: 'private',
    address: '460 Belvedere St, Arcadia, Pretoria',
    phones: [{ label: '012 304 1700' }],
    hours: H_24,
    note: { en: 'Dedicated maternity hospital with NICU.', af: 'Toegewyde kraamhospitaal met NISE.' },
  },
  {
    id: 'groenkloof',
    name: 'Life Groenkloof Hospital — Maternity',
    category: 'private',
    address: '50 George Storrar Dr, Groenkloof',
    phones: [{ label: '012 424 3600' }],
    hours: H_24,
  },
  {
    id: 'kloof',
    name: 'Mediclinic Kloof — Maternity',
    category: 'private',
    address: '511 Jochemus St, Erasmuskloof',
    phones: [{ label: '012 367 4000' }],
    hours: H_24,
  },

  // ---------------- National support & emergency ----------------
  {
    id: 'momconnect',
    name: 'MomConnect (National Dept of Health)',
    category: 'national',
    phones: [
      { label: '*134*550*2#', kind: 'ussd', note: { en: 'Free USSD', af: 'Gratis USSD' } },
      { label: '079 631 2456', kind: 'whatsapp', note: { en: 'WhatsApp “join”', af: 'WhatsApp “join”' } },
    ],
    note: {
      en: 'Free stage-based pregnancy messages and a helpdesk. Ask your clinic nurse for the 6-digit facility code to complete registration.',
      af: 'Gratis stadium-gebaseerde swangerskapboodskappe en ’n hulplyn. Vra jou kliniekverpleegster vir die 6-syfer-fasiliteitskode om registrasie te voltooi.',
    },
  },
  {
    id: 'ems',
    name: 'Public Ambulance / Gauteng EMS',
    category: 'national',
    phones: [
      { label: '112', note: { en: 'From any mobile', af: 'Van enige selfoon' } },
      { label: '10177', note: { en: 'Ambulance', af: 'Ambulans' } },
    ],
  },
  {
    id: 'netcare911',
    name: 'Netcare 911',
    category: 'national',
    phones: [{ label: '082 911' }],
  },
  {
    id: 'er24',
    name: 'ER24',
    category: 'national',
    phones: [{ label: '084 124' }],
  },
];

/** tel: href with SA numbers normalised to +27 where appropriate. */
export function telHref(label: string): string {
  const digits = label.replace(/[^\d*#+]/g, '');
  if (digits.includes('*') || digits.includes('#')) return `tel:${encodeURIComponent(digits)}`;
  if (/^0\d{9}$/.test(digits)) return `tel:+27${digits.slice(1)}`;
  return `tel:${digits}`;
}

export function whatsappHref(label: string, text = 'join'): string {
  const digits = label.replace(/\D/g, '');
  const intl = digits.startsWith('0') ? `27${digits.slice(1)}` : digits;
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

export function mapsHref(f: Pick<Facility, 'name' | 'address' | 'mapQuery'>): string {
  const q = f.mapQuery ?? [f.name, f.address].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
