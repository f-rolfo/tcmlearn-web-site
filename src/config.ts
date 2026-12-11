/**
 * Build settings (not visible text). The two flags come from the typed astro:env schema in
 * astro.config.mjs and are set per Netlify context in netlify.toml.
 * Contract: specs/002-netlify-hosting/contracts/page-output.md
 */
export { SITE_LAUNCHED, PUBLIC_UMAMI_WEBSITE_ID as UMAMI_WEBSITE_ID } from 'astro:env/server';

export const UMAMI_SCRIPT = 'https://cloud.umami.is/script.js';

/** Only the public address counts visits; previews and tcmlearn.netlify.app never do. */
export const UMAMI_DOMAINS = 'www.tcmlearn.com';

/** Store listings. The App Store badge shows "coming soon" while APP_STORE_URL is empty. */
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.tcmlearn.app';
export const APP_STORE_URL = '';
