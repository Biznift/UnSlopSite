// One place for every fact on the site (Site mode §3). FICTIONAL SAMPLE: the clinic, people, address, phone and prices
// below are invented to demonstrate UnSlopSite v4. A real build replaces each with the clinic's confirmed facts.
export const clinic = {
  name: 'Nirbhoy Dental', nameBn: 'নির্ভয় ডেন্টাল',
  area: 'Gulshan 2', city: 'Dhaka', postcode: '1212',
  street: 'Road 62 (sample address)', landmark: 'two lanes north of Gulshan 2 circle',
  phone: '+880 1700-000000', tel: '+8801700000000', wa: '8801700000000',
  email: 'hello@example.com',
  hours: [
    ['Saturday', '10:00', '21:00'], ['Sunday', '10:00', '21:00'], ['Monday', '10:00', '21:00'], ['Tuesday', '10:00', '21:00'],
    ['Wednesday', '10:00', '21:00'], ['Thursday', '10:00', '21:00'], ['Friday', '15:00', '21:00'],
  ],
  emergencyUntil: '22:00', replyMinutes: 60, visitMinutes: 40,
  pay: ['Cash', 'Visa / Mastercard', 'bKash'],
};

export const dentists = [
  { slug: 'farhana-kabir', name: 'Dr. Farhana Kabir', deg: 'BDS, FCPS (Conservative Dentistry & Endodontics)', reg: 'BMDC A-00000 (sample)',
    focus: 'Root canals, fillings, cracked and painful teeth', langs: 'Bangla, English',
    days: { Sat: '10–17', Sun: '10–17', Mon: '10–17', Tue: '10–17', Wed: '', Thu: '', Fri: '' },
    note: 'Sees most toothache cases. Explains the X-ray on screen before deciding anything.' },
  { slug: 'nusrat-jahan', name: 'Dr. Nusrat Jahan', deg: 'BDS, PGT (Paediatric Dentistry)', reg: 'BMDC A-00001 (sample)',
    focus: 'Check-ups, scaling, children from age 3', langs: 'Bangla, English, Hindi',
    days: { Sat: '14–21', Sun: '14–21', Mon: '14–21', Tue: '14–21', Wed: '14–21', Thu: '14–21', Fri: '15–21' },
    note: 'Evening and Friday clinic. Female dentist available every day of the week.' },
  { slug: 'tanvir-hossain', name: 'Dr. Tanvir Hossain', deg: 'BDS, MS (Orthodontics)', reg: 'BMDC A-00002 (sample)',
    focus: 'Braces, clear aligners, jaw and bite problems', langs: 'Bangla, English',
    days: { Sat: '', Sun: '', Mon: '', Tue: '', Wed: '10–19', Thu: '10–19', Fri: '' },
    note: 'Orthodontic consultations on Wednesday and Thursday, with a printed treatment timeline.' },
];

// [group, name, time, visits, price (number, from = true if it varies), included]
export const prices = [
  ['Check & clean', 'Check-up and consultation', '40 min', '1', 800, false, 'Exam, a written plan with prices'],
  ['Check & clean', 'Digital X-ray, one tooth', '5 min', '–', 500, false, 'Shown and explained on screen'],
  ['Check & clean', 'Full-mouth X-ray (OPG)', '10 min', '–', 1200, false, 'Needed for braces, implants, wisdom teeth'],
  ['Check & clean', 'Scaling and polishing', '45 min', '1', 2500, false, 'Both jaws, fluoride varnish'],
  ['Fix', 'Tooth-coloured filling', '30–45 min', '1', 3000, true, 'Per tooth, local anaesthetic'],
  ['Fix', 'Root canal, front tooth', '60 min', '1–2', 9000, true, 'X-rays during treatment'],
  ['Fix', 'Root canal, back tooth (molar)', '90 min', '2', 14000, true, 'X-rays during treatment; crown priced apart'],
  ['Fix', 'Extraction, simple', '30 min', '1', 2000, true, 'Aftercare sheet, follow-up call'],
  ['Fix', 'Wisdom tooth surgery', '60 min', '1', 8000, true, 'OPG first; stitches; review in 7 days'],
  ['Replace', 'Zirconia crown', '2 visits', '2', 18000, true, 'Temporary crown between visits'],
  ['Replace', 'Implant with crown', '3–6 months', '3–4', 70000, true, 'CT scan priced apart'],
  ['Straighten', 'Metal braces, full course', '12–24 months', 'monthly', 85000, true, 'Monthly adjustments included'],
  ['Straighten', 'Clear aligners, full course', '6–18 months', '6–8', 160000, true, 'Scan, aligners, retainers'],
  ['Brighten', 'In-clinic whitening', '75 min', '1', 15000, false, 'Shade check before and after'],
];

export const faq = [
  ['Are these the real prices?', 'They are the prices before you sit down. A filling or root canal can cost more if the tooth needs extra work; the dentist tells you the exact amount, in writing, before starting. You can say no and pay only for the check-up.'],
  ['How fast do you reply on WhatsApp?', 'Within an hour during opening hours. Messages after 21:00 are answered from 10:00 the next morning, unless it is an emergency call.'],
  ['Can I see a female dentist?', 'Yes, every day. Dr. Nusrat Jahan sees patients every evening, including Friday, and Dr. Farhana Kabir Saturday to Tuesday.'],
  ['Do you treat children?', 'From age 3. The first visit is a short check-up and a chance to sit in the chair, with nothing done that day unless the child is in pain.'],
  ['What should I bring to the first visit?', 'Any old X-rays or reports, a list of medicines you take, and your phone for the WhatsApp confirmation. Arrive 10 minutes early.'],
  ['Can I pay in instalments?', 'For braces and aligners, yes: a first payment and then monthly. For other treatment above ৳20,000 we split the bill across visits.'],
];

export const taka = n => '৳' + (n >= 100000 ? String(n).replace(/(\d+)(\d{2})(\d{3})$/, '$1,$2,$3') : n.toLocaleString('en-IN'));
