export const TSO_CONTACT = {
  phoneDigits: '9560952733',
  phoneDisplay: '+91 9560952733',
  phoneRaw: '+919560952733',
  telHref: 'tel:+919560952733',
  whatsappDigits: '919560952733',
  email: 'tsogreaternoida@gmail.com',
  address: 'Amrapali, Tech Zone 4, Greater Noida West, Uttar Pradesh, India',
  brandName: "Talent Shaper's Orbit",
};

export const TSO_SOCIALS = [
  {
    name: 'Instagram',
    handle: '@ts_orbit',
    href: 'https://www.instagram.com/ts_orbit?avpt=cmtnOTNzY3RjZmc=',
    canonicalHref: 'https://www.instagram.com/ts_orbit',
  },
  {
    name: 'Facebook',
    handle: "Talent Shaper's Orbit",
    href: 'https://www.facebook.com/share/1CxaQw1YCT/',
    canonicalHref: 'https://www.facebook.com/share/1CxaQw1YCT/',
  },
  {
    name: 'LinkedIn',
    handle: "Talent Shaper's Orbit",
    href: 'https://www.linkedin.com/in/talent-shapers-orbit-5a1152364?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    canonicalHref: 'https://www.linkedin.com/in/talent-shapers-orbit-5a1152364',
  },
  {
    name: 'YouTube',
    handle: '@talentshapersorbit',
    href: 'https://www.youtube.com/@talentshapersorbit',
    canonicalHref: 'https://www.youtube.com/@talentshapersorbit',
  },
];

export function getWhatsAppHref(
  message = "Hello Talent Shaper's Orbit, I would like to enquire about your courses and 2-day free demo classes."
) {
  const base = `https://wa.me/${TSO_CONTACT.whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildLeadWhatsAppMessage({
  name,
  phone,
  email,
  course,
  mode,
  topic,
  stage,
  message,
  sourceLabel = 'Demo / Callback Form',
}) {
  const lines = [
    `*New TSO Enquiry (${sourceLabel})*`,
    `Name: ${String(name || '').trim() || '-'}`,
    `Mobile / WhatsApp: ${String(phone || '').trim() || '-'}`,
    email && String(email).trim() ? `Email: ${String(email).trim()}` : null,
    course ? `Interested Course: ${course}` : null,
    mode ? `Preferred Mode: ${mode}` : null,
    topic ? `Topic: ${topic}` : null,
    stage ? `Stage: ${stage}` : null,
    message && String(message).trim() ? `Message: ${String(message).trim()}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}
