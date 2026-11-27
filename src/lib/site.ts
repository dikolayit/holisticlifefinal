import site from '../content/settings/site.json';
// Номер WhatsApp хранится в одном месте: src/content/settings/site.json (меняется в Decap).
export const waNumber = site.whatsapp.replace(/\D/g, '');
export const waLink = `https://wa.me/${waNumber}`;
export const waWithText = (text: string) => `${waLink}?text=${encodeURIComponent(text)}`;
export const googleReviews = site.googleReviews;
export const hoursNote = site.hoursNote;
