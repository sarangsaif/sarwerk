/** Company facts used across the site. Change them here only. */
export const site = {
  url: "https://www.sarwerk.ch",
  email: "hello@sarwerk.ch",
  phone: "+41 78 354 06 03",
  whatsapp: "41783540603",
  /** Required in the legal notice. While empty, the page says the details will follow. */
  owner: null as string | null,
  address: null as string[] | null,
};

/** Package prices per currency. Care is per month. */
export const prices = {
  CHF: { starter: 990, growth: 1990, care: 79 },
  EUR: { starter: 790, growth: 1590, care: 59 },
};

/** True when the build knows a mailbox (SMTP_USER and SMTP_PASS), so the form can send by itself. */
export const directMail = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
