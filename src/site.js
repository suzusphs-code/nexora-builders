const work = [
  { title: 'Kasundi & Co.', meta: 'Restaurant · Concept', art: { kind: 'plate', seed: 'kasundi' } },
  { title: 'Ironbridge Strength Club', meta: 'Gym · Concept', art: { kind: 'pulse', seed: 'ironbridge' } },
  { title: 'Aalaya Studio', meta: 'Interior design · Concept', art: { kind: 'room', seed: 'aalaya' } },
  { title: 'Smilewell Dental', meta: 'Clinic · Concept', art: { kind: 'smile', seed: 'smilewell' } },
  { title: 'Harbour Books', meta: 'Retail · Concept', art: { kind: 'blocks', seed: 'harbour' } },
  { title: 'Lantern Yoga', meta: 'Wellness · Concept', art: { kind: 'blocks', seed: 'lantern' } },
];
export default {
  name: 'Fieldwork Studio',
  tagline: 'Websites for local businesses',
  footerNote: 'A two-person studio building fast, plain-spoken websites for shops, clinics and kitchens.',
  contact: { email: 'hello@fieldwork.example', phone: '+91 98300 00000', address: 'Salt Lake, Kolkata 700091', hours: 'Mon–Fri, 10:00–18:00 IST' },
  form: {
    subject: 'New project enquiry', submit: 'Send enquiry',
    successTitle: 'Enquiry sent', successText: 'Thanks. We reply within two working days.',
    fields: [
      { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
      { name: 'business', label: 'Business name' },
      { name: 'budget', label: 'Budget range', type: 'select', required: true, options: ['Under ₹50,000', '₹50,000 – ₹1,50,000', 'Above ₹1,50,000', 'Not sure yet'] },
      { name: 'message', label: 'What do you need?', type: 'textarea', wide: true, required: true },
    ],
  },
  pages: [
    { path: '/', title: 'Home', nav: 'Home', sections: [
      { type: 'hero', variant: 'split', title: 'We build websites that people can actually use.',
        text: 'Fieldwork designs and builds small-business websites that load fast, read clearly on a phone and are easy to keep updated.',
        cta: [{ label: 'See our work', to: '/work' }, { label: 'Start a project', to: '/contact' }],
        art: { kind: 'blocks', seed: 'fieldwork-hero', label: 'Abstract block composition' } },
      { type: 'cards', title: 'What we do', columns: 3, items: [
        { title: 'Design', text: 'Layouts and type chosen for your customers, not copied from a template.' },
        { title: 'Development', text: 'Static, fast pages with no monthly hosting bill.' },
        { title: 'Care', text: 'Small fixes, content changes and a clear handover guide.' } ] },
      { type: 'gallery', title: 'Recent concept work', intro: 'Sample sites we built to show what a finished project looks like.', items: work.slice(0, 3) },
      { type: 'cta', title: 'Have a project in mind?', text: 'Tell us about your business and what you want the site to do.', to: '/contact', button: 'Send an enquiry' },
    ] },
    { path: '/work', title: 'Work', nav: 'Work', sections: [
      { type: 'gallery', title: 'Work', intro: 'All projects below are concept sites with sample content.', items: work },
    ] },
    { path: '/services', title: 'Services', nav: 'Services', sections: [
      { type: 'cards', title: 'Services', columns: 2, items: [
        { title: 'Brochure website', meta: '4–6 pages', text: 'Home, services, about and contact. Built to be found on Google and read on a phone.' },
        { title: 'Menu, price list or class timetable', meta: 'For restaurants, gyms, clinics', text: 'The information customers look for first, laid out so they find it in seconds.' },
        { title: 'Enquiry and booking forms', meta: 'No server needed', text: 'Forms connected to your inbox through a form service, so there is nothing to maintain.' },
        { title: 'Refresh of an existing site', meta: 'Audit + rebuild', text: 'We review what you have, keep what works and rebuild the rest.' } ] },
      { type: 'process', title: 'How a project runs', steps: [
        { title: 'Talk', text: 'A call to understand your customers and goals.' },
        { title: 'Plan', text: 'Page list, content outline and a fixed quote.' },
        { title: 'Build', text: 'Design and development with a preview link to review.' },
        { title: 'Launch', text: 'We publish, test every page and hand over the files.' } ] },
    ] },
    { path: '/about', title: 'About', nav: 'About', sections: [
      { type: 'text', title: 'About Fieldwork', paragraphs: [
        'Fieldwork is a small studio in Kolkata. We work with a handful of local businesses at a time so every project gets real attention.',
        'We build static websites: no database, no plugins to patch, nothing that breaks overnight. That keeps running costs close to zero.',
        'You always own your site. We hand over the full source and a short guide to editing it.' ] },
      { type: 'hours', title: 'Studio hours', rows: [['Monday – Friday', '10:00 – 18:00'], ['Saturday', 'By appointment'], ['Sunday', 'Closed']] },
    ] },
    { path: '/contact', title: 'Contact', nav: 'Contact', cta: true, sections: [
      { type: 'form', title: 'Tell us about your project', intro: 'A few lines is enough. We will reply with questions or a call time.' },
    ] },
  ],
};
