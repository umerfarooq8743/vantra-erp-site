export type ContactLink = { value: string; href: string };

export type ContactChannels = {
  email: ContactLink | null;
  phone: ContactLink | null;
  whatsapp: (ContactLink & { digits: string }) | null;
  address: string | null;
  /** True outside production builds; used to show configuration hints to the site owner. */
  isDevelopment: boolean;
  hasAny: boolean;
};
