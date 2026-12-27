export type Lang = 'EN' | 'HY' | 'RU';
export type Page =
  | 'home'
  | 'about'
  | 'armenia'
  | 'story'
  | 'international'
  | 'retail'
  | 'coffee-academy'
  | 'coffee'
  | 'products'
  | 'find-your-coffee'
  | 'solutions'
  | 'contact'
  | 'commitments'
  | 'partners';
export type Category =
  | 'coffeeBeans'
  | 'ground'
  | 'filter'
  | 'capsules'
  | 'tea'
  | 'chocolate'
  | 'sweets'
  | 'tableware';

export type Translations = Record<string, string>;

export type ContactForm = {
  activity: string;
  businessName: string;
  postal: string;
  city: string;
  country: string;
  firstName: string;
  lastName: string;
  phone: string;
  mobile: string;
  email: string;
  project: string;
};
