import { CONTACT_CHANNELS } from '../src/site.config.mjs';
import { DEMO_ROUTES, ROUTES } from './helpers';

// The site has two contact states (src/site.config.mjs, CONTACT_CHANNELS.form_endpoint). Without an
// endpoint every page shows the e-mail address; with one it shows the real form. The normal run
// (npm run test:e2e) reads the built site without an endpoint. "npm run test:form" sets FORM_ENDPOINT
// and runs the tests marked @form against the form, and those marked @sample against the e-mail state
// of the sample pages, which only the dev server shows.
export const FORM_ON = Boolean(CONTACT_CHANNELS.form_endpoint);
export const FORM_ONLY = 'Needs the form: run "npm run test:form".';
export const MAIL_ONLY = 'Only while no form endpoint is set.';

/** Path of a published or sample page. Only the dev servers of "npm run test:form" serve the samples. */
export const anyPathOf = (key: string, locale: string) => {
  const r = [...ROUTES, ...DEMO_ROUTES].find((x: any) => x.key === key && x.locale === locale);
  if (!r) throw new Error(`No route for ${key} in ${locale}`);
  return r.path as string;
};
/** A job advert; every advert is sample content today. */
export const JOB_KEY = [...ROUTES, ...DEMO_ROUTES].find((r: any) => r.type === 'job')!.key as string;
