const work = [
  { title: 'Kasundi & Co.', meta: 'Restaurant · Concept', art: { kind: 'plate', seed: 'kasundi' } },
  { title: 'Ironbridge Strength Club', meta: 'Gym · Concept', art: { kind: 'pulse', seed: 'ironbridge' } },
  { title: 'Aalaya Studio', meta: 'Interior design · Concept', art: { kind: 'room', seed: 'aalaya' } },
  { title: 'Smilewell Dental', meta: 'Clinic · Concept', art: { kind: 'smile', seed: 'smilewell' } },
  { title: 'Harbour Books', meta: 'Retail · Concept', art: { kind: 'blocks', seed: 'harbour' } },
  { title: 'Lantern Yoga', meta: 'Wellness · Concept', art: { kind: 'blocks', seed: 'lantern' } },
];

export default {
  name: 'NEXORA',
  brandParts: ['NE', 'X', 'ORA'],
  brandSub: 'Digital Agency',
  tagline: 'Build your digital future',
  footerNote: 'Web design, development and digital experiences. Your vision. Our creation.',
  demoNote: 'Project examples on this site are concept designs with sample content.',
  contact: {
    email: 'suzu.sphs@gmail.com',
    phone: '+91 90629 80203',
    hours: 'Message us any time. We reply as soon as we can.',
  },
  form: {
    subject: 'New project enquiry', submit: 'Send enquiry',
    successTitle: 'Enquiry sent', successText: 'Thanks for getting in touch. We will reply soon.',
    fields: [
      { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
      { name: 'service', label: 'What do you need?', type: 'select', required: true, options: ['A new website', 'Redesign of my site', 'Landing page', 'Web application', 'Not sure yet'] },
      { name: 'message', label: 'Tell us about your project', type: 'textarea', wide: true, required: true },
    ],
  },
  pages: [
    { path: '/', title: 'Home', nav: 'Home', sections: [
      { type: 'hero', variant: 'split', title: 'Build your digital future.', accent: 'digital',
        text: 'Nexora is a digital agency. We design and build fast, modern websites that help your business look sharp and win customers.',
        sub: 'Web Design · Development · Digital Experiences',
        cta: [{ label: 'Let’s build together', to: '/contact' }, { label: 'See our work', to: '/work' }],
        art: { kind: 'browser', seed: 'nexora', label: 'A website shown on a desktop and a phone' } },
      { type: 'features', items: [
        { icon: 'code', title: 'Custom websites', text: 'Designed around your business, not a template.' },
        { icon: 'bolt', title: 'Fast & responsive', text: 'Quick to load and easy to use on every screen.' },
        { icon: 'gem', title: 'Modern designs', text: 'Clean, confident layouts that build trust.' },
        { icon: 'support', title: 'Dedicated support', text: 'One team to ask when you need a change.' } ] },
      { type: 'cards', title: 'What we build', columns: 3, items: [
        { title: 'Business websites', meta: 'Websites', text: 'Clear, professional sites that explain what you do and make it easy to get in touch.' },
        { title: 'Landing pages', meta: 'Campaigns', text: 'Focused single pages for an offer, event or launch, with forms that reach your inbox.' },
        { title: 'Redesigns', meta: 'Refresh', text: 'We keep what works on your current site and rebuild the rest to look and perform better.' } ] },
      { type: 'gallery', title: 'Recent concept work', intro: 'Sample websites we designed to show what a finished project looks like.', items: work.slice(0, 3) },
      { type: 'cta', title: 'Your vision. Our creation.', text: 'Tell us what you want to build and we will take it from there.', to: '/contact', button: 'Let’s build together' },
    ] },
    { path: '/services', title: 'Services', nav: 'Services', sections: [
      { type: 'cards', title: 'Services', intro: 'Everything you need to get a great website online.', columns: 2, items: [
        { title: 'Web design', meta: 'Design', text: 'Layouts, colour and type chosen for your customers and your brand.' },
        { title: 'Web development', meta: 'Build', text: 'Fast, responsive sites built with modern tools and tested on real screens.' },
        { title: 'Forms and enquiries', meta: 'Leads', text: 'Contact and booking forms that send straight to your email.' },
        { title: 'Ongoing support', meta: 'Care', text: 'Content changes, fixes and advice after launch.' } ] },
      { type: 'process', title: 'How a project runs', steps: [
        { title: 'Discover', text: 'We learn about your business, customers and goals.' },
        { title: 'Design', text: 'You see the look and layout before we build.' },
        { title: 'Build', text: 'We develop the site and test it on phones and desktops.' },
        { title: 'Launch', text: 'We publish it and stay on hand for changes.' } ] },
    ] },
    { path: '/work', title: 'Work', nav: 'Work', sections: [
      { type: 'gallery', title: 'Work', intro: 'Concept projects with sample content, built to show our range.', items: work },
    ] },
    { path: '/about', title: 'About', nav: 'About', sections: [
      { type: 'text', title: 'About Nexora', paragraphs: [
        'Nexora is a digital agency focused on web design, development and digital experiences.',
        'We believe a good website should be fast, clear and easy to run. We keep our process simple and talk to you in plain language.',
        'Whether you are launching something new or fixing a site that is not working, we would like to hear about it.' ] },
      { type: 'cta', title: 'Let’s build something together.', to: '/contact', button: 'Start a project' },
    ] },
    { path: '/contact', title: 'Contact', nav: 'Contact', cta: true, sections: [
      { type: 'form', title: 'Let’s build together', intro: 'Share a few details about your project and we will reply by email or phone.' },
    ] },
  ],
};
