export const contactDetails = {
  phone: '+374 11 808080',
  phoneHref: 'tel:+37411808080',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9s%20Richard%2C%2013%20Abovyan%20Street%2C%20Yerevan',
  instagram: 'https://www.instagram.com/cafes_richard_yerevan/',
  facebook: 'https://www.facebook.com/107659511044072/',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || '',
};

export const hasContactEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactDetails.email);
