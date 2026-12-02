/* Single source of truth for site content.
   Components import from here and never hardcode content.
   Everything below is placeholder content to be replaced. */

export const instructor = {
  name: 'Alex Kimani',
  firstName: 'Alex',
  brand: 'Alex Kimani Fitness',
  title: 'Personal trainer and nutrition coach',
  whatsapp: '254718525592', // international format, no + or spaces
  email: 'hello@alexxkimani.com',
  responseTime: '24 hours',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'areas', label: 'Where we train' },
  { id: 'results', label: 'Results' },
  { id: 'faq', label: 'FAQ' },
];

export const hero = {
  headline: 'Strength, fat loss and better eating, coached one-on-one.',
  subheadline: `Train with ${instructor.name} online or in person, wherever suits you.`,
  badge: 'Mobile trainer, Nairobi',
  primaryCta: { label: 'Book a free intro call', to: 'contact' },
  secondaryCta: { label: 'See packages and rates', to: 'packages' },
  // Set to { src, alt } once the instructor's photo is ready, for example:
  // image: { src: '/images/alex-hero.webp', alt: 'Alex Kimani coaching a client through a deadlift' },
    image: {
    src: 'https://images.unsplash.com/photo-1758875569256-f37c438cac65?auto=format&fit=crop&w=800&h=1000&q=80',
    alt: 'A personal trainer watching a woman lift weights in a gym',
  },
};

export const trainingModes = [
  {
    id: 'online',
    label: 'Train online',
    description:
      'Live sessions on Google Meet, a plan built around your schedule, and WhatsApp support between sessions.',
  },
  {
    id: 'inPerson',
    label: 'Train in person',
    description: `${instructor.firstName} comes to you: your gym, your estate or a park nearby. You choose the place and the time.`,
  },
];

export const about = {
  heading: `Hi, I'm ${instructor.name}.`,
  paragraphs: [
    'I help busy people get stronger, lose fat and eat well without living in the gym. I started coaching because I saw how many people quit, not from lack of effort but from lack of a plan that fit their life.',
    'Whether we train over Google Meet or meet at your gym, I start by learning where you are now and where you want to be. Then I build the plan around you.',
  ],
  credentials: [
    'Certified personal trainer (add certification)',
    'Nutrition coaching qualification (add qualification)',
    '6+ years coaching clients of all levels (edit)',
    'First aid and CPR certified (edit)',
  ],
  image: {
    src: 'https://images.unsplash.com/photo-1758875569399-99a7d80ace43?auto=format&fit=crop&w=800&h=1000&q=80',
    alt: 'A personal trainer and a client reviewing a workout plan together in a gym',
  },
};

export const services = {
  heading: 'What you get',
  items: [
    {
      id: 'workouts',
      title: 'Workout programming',
      text: 'A training plan written for your goal, your equipment and the days you can actually train. It changes as you get stronger.',
    },
    {
      id: 'nutrition',
      title: 'Diet and nutrition advice',
      text: 'Practical guidance on what to eat, built around Kenyan food, your budget and your routine. No crash diets.',
    },
    {
      id: 'online',
      title: 'Online coaching',
      text: 'Live sessions on Google Meet plus regular check-ins, so you stay accountable wherever you are.',
    },
    {
      id: 'inPerson',
      title: 'In-person training',
      text: 'One-on-one sessions at a place of your choice. Bring the effort, and the plan is taken care of.',
    },
  ],
  image: {
    src: 'https://images.unsplash.com/photo-1758875570185-eaed16371474?auto=format&fit=crop&w=800&h=1000&q=80',
    alt: 'A trainer spotting a client during push-ups in a gym',
  },
};

export const howItWorks = {
  heading: 'How it works',
  steps: [
    {
      title: 'Tell Alex about you',
      text: 'Fill in the short form below. It takes two minutes and opens a WhatsApp chat with Alex.',
    },
    {
      title: 'Talk it through',
      text: 'Alex replies, learns where you are and where you want to be, and agrees a time for a call if needed.',
    },
    {
      title: 'Start training',
      text: 'Pick a package, get your plan and begin, online or in person.',
    },
  ],
  backgroundImage: {
    src: 'https://images.unsplash.com/photo-1648542036561-e1d66a5ae2b1?auto=format&fit=crop&w=1600&q=70',
  },
};

export const packages = {
  heading: 'Packages and rates',
  intro: 'Not sure which one fits? Send the form and Alex will recommend one after you talk.',
  ctaLabel: 'Ask about this package',
  items: [
    {
      id: 'single',
      name: 'Single session',
      price: 'KES 2,500',
      unit: 'per session',
      features: ['60 minutes, online or in person', 'A workout built for that day', 'Good for trying Alex out'],
    },
    {
      id: 'online',
      name: 'Online coaching',
      price: 'KES 8,000',
      unit: 'per month',
      featured: true,
      features: [
        'Custom workout plan, updated monthly',
        'Nutrition guidance',
        'Weekly Google Meet check-in',
        'WhatsApp support between sessions',
      ],
    },
    {
      id: 'inPerson',
      name: 'In-person training',
      price: 'KES 18,000',
      unit: 'per month',
      features: [
        '8 one-on-one sessions at your location',
        'Custom workout plan',
        'Nutrition guidance',
        'WhatsApp support',
      ],
    },
  ],
};

export const areas = {
  heading: 'Online, or at your place',
  text: 'Online sessions work from anywhere with a phone or laptop. For in-person training, Alex travels to you. Current areas are listed here, and the schedule changes, so ask if yours is missing.',
  onlineLabel: 'Online, from anywhere',
  locations: ['Kilimani', 'Westlands', 'Lavington', 'Kileleshwa', 'Parklands', 'Karen', 'South B', 'Roysambu'],
  ctaPrefix: 'Not on the list?',
  ctaLink: 'Ask about your area',
  image: {
    src: 'https://images.unsplash.com/photo-1686247167200-d74f0f24b5be?auto=format&fit=crop&w=1600&h=700&q=75',
    alt: 'A man deadlifting a barbell outdoors in a park',
  },
};

export const results = {
  heading: 'What clients say',
  items: [
    {
      id: 'client-1',
      quote: 'I had tried training alone for years. Within three months I was lifting more than I ever had and eating properly.',
      name: 'Wanjiru M.',
      detail: 'In-person training, Kilimani',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&crop=faces&w=160&h=160&q=75',
    },
    {
      id: 'client-2',
      quote: 'The Google Meet sessions fit around my work trips. I never felt like I was doing it by myself.',
      name: 'Brian O.',
      detail: 'Online coaching',
      image: 'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&crop=faces&w=160&h=160&q=75',
    },
    {
      id: 'client-3',
      quote: 'The nutrition advice was realistic. No weird foods, just a plan I could follow on my budget.',
      name: 'Amina H.',
      detail: 'Online coaching',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&crop=faces&w=160&h=160&q=75',
    },
  ],
};

export const faq = {
  heading: 'Questions people ask',
  items: [
    {
      id: 'gym',
      question: 'Do I need a gym membership?',
      answer: 'No. Alex can build a plan for a gym, for home with basic equipment, or for a park workout.',
    },
    {
      id: 'online',
      question: 'How do online sessions work?',
      answer: 'Sessions run live on Google Meet. Alex watches your form, adjusts the workout and answers questions as you go.',
    },
    {
      id: 'nutrition-only',
      question: 'Can I get nutrition advice without training?',
      answer: 'Yes. Mention it in the form and Alex will talk you through the options.',
    },
    {
      id: 'health',
      question: 'What if I have an injury or a health condition?',
      answer: 'Tell Alex in the form. Training and diet advice here is general guidance and does not replace your doctor, so check with them first if you have a medical condition.',
    },
    {
      id: 'payment',
      question: 'How do I pay?',
      answer: 'Alex shares payment details on WhatsApp once you agree on a package. M-Pesa is accepted.',
    },
  ],
  panel: {
    heading: 'Still have a question?',
    text: 'Message Alex directly on WhatsApp. You will usually get a reply within a day.',
    ctaLabel: 'Message on WhatsApp',
    message: 'Hi Alex, I have a question about training.',
  },
};

export const contact = {
  heading: 'Book a free intro call',
  text: `Tell ${instructor.firstName} a bit about you. The form opens WhatsApp with your answers, and the conversation carries on from there. Expect a reply within ${instructor.responseTime}.`,
  directPrefix: 'Prefer to just say hello?',
  directLink: 'Message on WhatsApp',
};

export const intake = {
  goals: ['Lose weight', 'Build muscle', 'Improve general fitness', 'Train for a sport or event', 'Eat better'],
  experience: ['Beginner', 'Some experience', 'Advanced'],
  times: ['Mornings', 'Afternoons', 'Evenings', 'Weekends'],
  modes: [
    { id: 'online', label: 'Online' },
    { id: 'inPerson', label: 'In person' },
    { id: 'either', label: 'Not sure yet' },
  ],
};

export const socials = [
  { platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/' },
  { platform: 'tiktok', label: 'TikTok', url: 'https://tiktok.com/' },
  { platform: 'youtube', label: 'YouTube', url: '' }, // empty url = hidden
  { platform: 'facebook', label: 'Facebook', url: '' },
];

export const footer = {
  tagline: `${instructor.title}. Online and in person across Nairobi.`,
  location: 'Nairobi, Kenya (mobile trainer)',
  disclaimer: 'Training and nutrition advice is general guidance and does not replace medical advice.',
};