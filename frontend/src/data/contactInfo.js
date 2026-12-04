export const TSO_CONTACT = {
  phoneDigits: '9560952733',
  phoneDisplay: '+91 9560952733',
  phoneRaw: '+919560952733',
  telHref: 'tel:+919560952733',
  whatsappDigits: '9560952733',
  email: 'info@talentshapersorbit.in',
  address: 'Tech Zone 4, Greater Noida, Uttar Pradesh, India',
};

export const TSO_SOCIALS = [
  {
    name: 'Instagram',
    handle: '@ts_orbit',
    href: 'https://www.instagram.com/ts_orbit?avpt=cmtnOTNzY3RjZmc=',
  },
  {
    name: 'Facebook',
    handle: 'Talent Shapers Orbit',
    href: 'https://www.facebook.com/share/1CxaQw1YCT/',
  },
  {
    name: 'LinkedIn',
    handle: 'Talent Shapers Orbit',
    href: 'https://www.linkedin.com/in/talent-shapers-orbit-5a1152364?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  },
  {
    name: 'YouTube',
    handle: '@talentshapersorbit',
    href: 'https://www.youtube.com/@talentshapersorbit',
  },
];

export function getWhatsAppHref(
  message = 'Hello Talent Shapers Orbit, I would like to enquire about your courses and free demo classes.'
) {
  const base = `https://wa.me/${TSO_CONTACT.whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
