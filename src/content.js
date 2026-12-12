// All site copy and contact details live here.
// Fill in `contact.phone` and `contact.address` when ready; empty values are hidden on the page.
// `team` and `stories` stay empty until there are verified profiles and stories shared with permission.

export const site = {
  name: 'Malti Mother Care',
  tagline: 'Fertility care with compassion',
}

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Care & Treatments', href: '#care' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
]

export const contact = {
  phone: '',          // e.g. '+91 00000 00000'
  address: '',        // e.g. 'Clinic name, street, city'
  instagram: { handle: '@malti_mothercare', url: 'https://www.instagram.com/malti_mothercare/' },
}

export const hero = {
  eyebrow: 'Fertility and IVF care',
  titleStart: 'Your journey to parenthood deserves',
  titleEm: 'compassionate care.',
  sub: 'A thoughtful space for fertility guidance, personalised care and support at every step.',
  note: 'Your first visit is a conversation, not a commitment.',
  principles: ['Personalised guidance', 'Compassionate support', 'Care-led approach'],
}

export const about = {
  eyebrow: 'Our belief',
  title: 'Care that begins with listening',
  body: 'We understand that every journey is unique. Our team is here to listen, guide and help you explore the right next steps with care.',
}

export const care = {
  eyebrow: 'Care & treatments',
  title: 'Where we can help',
  intro: 'Start with a conversation. We will explain your options and plan the next steps together.',
  items: [
    { title: 'Fertility consultation', text: 'Expert guidance for your fertility journey.' },
    { title: 'IVF guidance', text: 'Advanced care with personalised plans.' },
    { title: 'Fertility evaluation', text: 'Comprehensive assessment and counselling.' },
    { title: 'Ongoing care & support', text: 'With you at every step.' },
  ],
}

export const quote = {
  lines: ['Every journey is personal.', 'Your care should be too.'],
}

export const steps = {
  eyebrow: 'How it works',
  title: 'Your IVF journey, simplified',
  items: [
    { title: 'Talk to us', text: 'Tell us where you are and what you would like to know.' },
    { title: 'Understand your needs', text: 'We look at your history and any tests together.' },
    { title: 'Explore your options', text: 'We explain each option in plain words, so you can decide.' },
    { title: 'Move forward with support', text: 'We stay with you through treatment and after.' },
  ],
}

export const approach = {
  eyebrow: 'Our approach',
  title: 'Built on trust, guided by care.',
  items: [
    { title: 'We listen with empathy.', text: 'Your questions and worries shape the plan.' },
    { title: 'We explain with clarity.', text: 'No jargon. You always know what happens next and why.' },
    { title: 'We support with care.', text: 'Someone from the team is there at every stage.' },
  ],
}

export const faqs = {
  eyebrow: 'Questions',
  title: 'Frequently asked questions',
  items: [
    {
      q: 'When should I seek fertility guidance?',
      a: 'Whenever you have questions about your fertility. The clinic team will talk through your situation and advise on timing.',
    },
    {
      q: 'What can I expect at a first consultation?',
      a: 'A conversation about your history, your questions and what matters to you. The clinic team will explain any tests they suggest and why.',
    },
    {
      q: 'Will my care plan be personalised?',
      a: 'Yes. Your plan is built around your history and preferences, and the clinic team confirms each step with you before it starts.',
    },
  ],
}

export const closing = {
  title: 'A conversation can be a gentle first step.',
  text: 'Send us a message and we will get back to you.',
}

// Add verified profiles: { name, role, photo } (photo = file name in public/images without .jpg)
export const team = []

// Add stories shared with written permission: { quote, name }
export const stories = []
