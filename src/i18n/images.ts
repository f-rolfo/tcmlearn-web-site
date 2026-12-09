/** Image assets from the handoff, imported so Astro hashes them and knows their size. */
import inicio from '../assets/phone-inicio.webp';
import manual from '../assets/phone-manual.webp';
import atlas from '../assets/phone-atlas.webp';
// src/assets/phone-practica.webp (the app's Práctica video screen) is kept, unused, for when the
// practice videos ship (specs/003-support-page FR-015).
import repaso from '../assets/phone-repaso.webp';
import lisoM from '../assets/phone-atlas-liso-m.webp';
import lisoF from '../assets/phone-atlas-liso-f.webp';
import xrayM from '../assets/phone-atlas-xray-m.webp';
import xrayF from '../assets/phone-atlas-xray-f.webp';
import organsM from '../assets/phone-atlas-organs-m.webp';
import organsF from '../assets/phone-atlas-organs-f.webp';
import sheetVc17 from '../assets/phone-sheet-vc17.webp';
import logoIamtc from '../assets/logo-iamtc.webp';
import logoFundacion from '../assets/logo-fundacion.webp';
import logoMaindscode from '../assets/maindscode-logo-horizontal.svg';
import type { AtlasBody, AtlasView, PhoneTabKey } from './types';

export const PHONE_SCREENS: Record<PhoneTabKey, ImageMetadata> = { inicio, manual, atlas, repaso };

export const ATLAS_SCREENS: Record<`${AtlasView}-${AtlasBody}`, ImageMetadata> = {
  'liso-m': lisoM,
  'liso-f': lisoF,
  'rx-m': xrayM,
  'rx-f': xrayF,
  'org-m': organsM,
  'org-f': organsF,
};

export const SHEET_VC17 = sheetVc17;

export const PARTNER_LOGOS = { iamtc: logoIamtc, fundacion: logoFundacion } as const;

export const MAINDSCODE_LOGO = logoMaindscode;
