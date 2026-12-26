/** Checks shared by the form in the browser and the route that sends it. */
export const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/;
export const LIMITS = { topic: 80, name: 120, email: 200, company: 160, website: 300, message: 3000 } as const;
export type Field = keyof typeof LIMITS;
export type Inquiry = Record<Field, string>;
