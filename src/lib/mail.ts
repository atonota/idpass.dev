// E-mail links that stand in for the forms while CONTACT_CHANNELS.form_endpoint is empty (owner's
// decision, 27 Dec 2026). The subject carries the visitor's topic, so it survives without JavaScript.
import { CONTACT_CHANNELS, EXTERNAL_LINKS, PRODUCT_NAME } from '../site.config.mjs';

/** True while a form has somewhere to send to. Without it no page may show a form. */
export const HAS_FORM = Boolean(CONTACT_CHANNELS.form_endpoint);

/** Topics of a contact enquiry, in page order. */
export const CONTACT_INTENTS = ['sales', 'demo', 'partnership', 'supplier', 'media', 'general'];

/** Every subject starts with the product name, so the message is easy to find on both sides. */
export const SUBJECT_START = `${PRODUCT_NAME}: `;

export const mailHref = (...subject: string[]) =>
  EXTERNAL_LINKS.supportEmail + (subject.length ? `?subject=${encodeURIComponent(SUBJECT_START + subject.join(', '))}` : '');
