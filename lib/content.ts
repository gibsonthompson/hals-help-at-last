// All page copy lives here so the pages, the FAQ schema and llms-full.txt
// always say exactly the same thing. AI engines trust sites whose facts agree everywhere.

import { site, inArea } from './site';

export type Faq = { q: string; a: string };
export type Section = { heading: string; body: string[]; list?: string[] };

const price = `$${site.moldTest.price}`;

// ---------- Mold Testing (main offer) ----------
export const moldTesting = {
  path: '/mold-testing',
  title: `${price} Mold Test`,
  metaTitle: `${price} Mold Testing${inArea} | ${site.name}`,
  description: `Professional mold testing for ${price} flat. On-site inspection, moisture readings and lab-analyzed samples from ${site.name}, a water damage and mold company since ${site.foundingYear}.`,
  answer: `${site.name} offers a professional mold test for a flat ${price}. A technician inspects the areas you are concerned about, takes moisture readings to find the water source, collects samples for an independent lab, and gives you plain-English results so you know whether you have a mold problem and what to do about it.`,
  sections: [
    {
      heading: `What The ${price} Mold Test Includes`,
      body: [`One flat price, quoted up front. No surprise fees added at the door.`],
      list: [...site.moldTest.includes],
    },
    {
      heading: 'Who Should Get A Mold Test',
      body: [
        'A mold test makes sense any time you suspect mold but cannot see how far it goes, or you need proof for a buyer, landlord, tenant or insurance claim.',
      ],
      list: [
        'You smell a musty or earthy odor that will not go away',
        'You had a leak, flood or plumbing failure in the past year',
        'You see spots, staining or discoloration on walls, ceilings or under sinks',
        'Allergy-like symptoms get better when you leave the house',
        'You are buying, selling or renting a home',
        'You want to confirm mold is gone after cleanup or remediation',
      ],
    },
    {
      heading: 'How It Works',
      body: [
        'Call to book a time. A technician comes to the property, walks the areas of concern with you, checks moisture levels and collects samples. Samples go to an independent lab. You get your results explained in plain language, along with a clear next step: either nothing to worry about, or exactly what needs fixing.',
      ],
    },
    {
      heading: 'Why Testing Comes Before Remediation',
      body: [
        'Mold always follows moisture. Removing mold without finding the water source means it grows back. Testing tells you what is there, how widespread it is and where the moisture is coming from, so any remediation is sized correctly and you do not pay for work you do not need.',
      ],
    },
  ] as Section[],
  faqs: [
    { q: 'How much does a mold test cost?', a: `A mold test from ${site.name} is a flat ${price}. The price is quoted before the visit and covers the inspection, moisture readings, lab-analyzed samples and an explanation of the results.` },
    { q: `What is included in the ${price} mold test?`, a: site.moldTest.includes.join('. ') + '.' },
    { q: 'Do I need a mold test if I can already see mold?', a: 'Visible mold confirms there is a problem, but it does not show how far it has spread behind walls or under floors, or where the moisture is coming from. A test answers those questions so the fix is the right size.' },
    { q: 'Is a cheap mold test worth it?', a: `Yes, when it includes real lab analysis and moisture readings. Many companies charge several hundred dollars for testing. ${site.name} keeps it at ${price} so homeowners can find out what they are dealing with before spending money on remediation.` },
    { q: 'Can mold make you sick?', a: 'According to the EPA and CDC, mold exposure can cause allergy-like symptoms such as sneezing, runny nose, red eyes and skin rash, and can trigger asthma attacks in sensitive people. Anyone with health concerns should talk to a doctor.' },
    { q: 'How fast can mold grow after a leak?', a: 'The EPA notes that mold can begin growing within 24 to 48 hours after materials get wet. That is why fast drying and testing after a leak matters.' },
  ] as Faq[],
};

// ---------- Mold Remediation ----------
export const moldRemediation = {
  path: '/mold-remediation',
  title: 'Mold Remediation',
  metaTitle: `Mold Remediation And Removal${inArea} | ${site.name}`,
  description: `Mold remediation from ${site.name}: containment, removal of contaminated materials, cleaning, drying and fixing the moisture source so mold does not come back. Serving homeowners since ${site.foundingYear}.`,
  answer: `${site.name} removes mold the right way: contain the area so spores do not spread, remove and clean contaminated materials, dry everything out, and fix the moisture problem that caused the growth. Remediation is quoted in writing after a ${price} mold test or inspection shows what is needed.`,
  sections: [
    {
      heading: 'Our Mold Remediation Process',
      body: ['Every job follows the same steps so nothing is skipped.'],
      list: [
        'Inspect and test to confirm the extent of the mold',
        'Find and stop the moisture source',
        'Set up containment to keep spores out of clean areas',
        'Remove mold-damaged materials that cannot be cleaned',
        'Clean and treat affected surfaces',
        'Dry the area and confirm moisture is back to normal',
      ],
    },
    {
      heading: 'When To Call A Professional',
      body: [
        'The EPA suggests homeowners can often clean small areas of mold themselves, but larger areas (more than about 10 square feet), mold inside walls or HVAC systems, and mold caused by contaminated water should be handled by a professional.',
      ],
    },
    {
      heading: 'Common Places We Find Mold',
      body: ['Mold grows wherever moisture sits long enough.'],
      list: ['Basements and crawl spaces', 'Bathrooms and under sinks', 'Attics and roof decking', 'Behind drywall after leaks', 'Around windows and doors', 'HVAC systems and ductwork'],
    },
  ] as Section[],
  faqs: [
    { q: 'How much does mold remediation cost?', a: `It depends on how much area is affected and what materials are involved. ${site.name} gives a written quote after a ${price} mold test or inspection, so you know the price before work starts.` },
    { q: 'Will the mold come back after remediation?', a: 'Mold returns when the moisture source is not fixed. Finding and stopping the water source is part of every remediation job, which is what keeps mold from coming back.' },
    { q: 'Can I just bleach the mold?', a: 'The EPA does not recommend bleach as a routine way to clean up mold. Porous materials like drywall and carpet often need to be removed, and the moisture problem has to be fixed or the mold will return.' },
    { q: 'Do I need to leave my home during mold remediation?', a: 'Usually not. Containment keeps the work area sealed off from the rest of the house. For large jobs or people with health sensitivities, we will tell you up front if staying elsewhere makes sense.' },
  ] as Faq[],
};

// ---------- Water Damage ----------
export const waterDamage = {
  path: '/water-damage-restoration',
  title: 'Water Damage Restoration',
  metaTitle: `Water Damage Restoration${inArea} | ${site.name}`,
  description: `Water damage cleanup and drying from ${site.name}. Water removal, structural drying and moisture checks to stop mold before it starts. In business since ${site.foundingYear}.`,
  answer: `${site.name} handles water damage from leaks, burst pipes, appliance failures and flooding: removing standing water, drying walls, floors and framing, and checking moisture levels until the structure is dry. Fast drying is the best way to prevent mold, which the EPA notes can start growing within 24 to 48 hours.`,
  sections: [
    {
      heading: 'Water Damage We Handle',
      body: ['If water got somewhere it should not be, we can help.'],
      list: ['Burst or leaking pipes', 'Water heater and appliance leaks', 'Roof and window leaks', 'Basement and crawl space water', 'Toilet and sink overflows', 'Storm and flood water'],
    },
    {
      heading: 'How We Dry Out Your Home',
      body: [
        'We remove standing water, pull out materials that cannot be saved, and set up drying equipment. Moisture readings are taken until walls, floors and framing are back to normal. Then we confirm there is no hidden moisture left that could turn into mold.',
      ],
    },
    {
      heading: 'What To Do Right After A Leak',
      body: ['These steps limit damage while you wait for help.'],
      list: [
        'Shut off the water at the source or the main valve',
        'Turn off power to wet areas if it is safe to do so',
        'Move furniture and valuables out of the water',
        'Take photos and video for your insurance company',
        'Call a professional to start drying as soon as possible',
      ],
    },
  ] as Section[],
  faqs: [
    { q: 'How long does it take to dry out water damage?', a: 'Most homes take a few days of professional drying, depending on how much water there was and what materials got wet. Moisture readings decide when drying is finished, not a set number of days.' },
    { q: 'Will water damage turn into mold?', a: 'It can. The EPA says mold can begin growing within 24 to 48 hours on wet materials. Fast water removal and drying is the best prevention, and a mold test afterward confirms nothing was missed.' },
    { q: 'Does homeowners insurance cover water damage?', a: 'Many policies cover sudden water damage like a burst pipe but not slow leaks or flooding. Check your policy and call your insurer. Photos and moisture readings from the cleanup help support a claim.' },
  ] as Faq[],
};

export const services = [moldTesting, moldRemediation, waterDamage];

// ---------- About ----------
export const about = {
  path: '/about',
  title: `About ${site.name}`,
  metaTitle: `About ${site.name} | Water Damage And Mold Since ${site.foundingYear}`,
  description: `${site.name} has helped homeowners with water damage, mold testing and mold remediation since ${site.foundingYear}. Honest answers, flat-rate ${price} mold testing and work done right.`,
  answer: `${site.name} is a water damage and mold remediation company that has been helping homeowners since ${site.foundingYear}. The company is known for its flat-rate ${price} mold test, which lets people find out if they have a mold problem without paying hundreds of dollars first.`,
  sections: [
    {
      heading: 'What We Believe',
      body: [
        'Most people call a mold company scared and unsure what is going on. They deserve straight answers, not a sales pitch. That is why we start with an affordable test, explain the results in plain language, and only recommend remediation when the results show it is needed.',
      ],
    },
    {
      heading: 'What We Do',
      body: ['Three services, all connected by one thing: moisture.'],
      list: [`${price} mold testing`, 'Mold remediation and removal', 'Water damage cleanup and drying'],
    },
  ] as Section[],
};

// ---------- General FAQ ----------
export const generalFaqs: Faq[] = [
  { q: `What does ${site.name} do?`, a: `${site.name} provides mold testing, mold remediation and water damage restoration for homes. The main offer is a flat ${price} mold test.` },
  { q: `How long has ${site.name} been in business?`, a: `Since ${site.foundingYear}.` },
  { q: `How do I book the ${price} mold test?`, a: `Call or text us to pick a time, or use the contact page. The price is ${price} flat, quoted before the visit.` },
  { q: 'What are the signs of mold in a house?', a: 'Common signs include a musty smell, visible spots or discoloration, peeling paint or warped drywall, past leaks or water stains, and allergy-like symptoms that improve when you leave the house.' },
  { q: 'What is the difference between mold testing and mold remediation?', a: 'Mold testing finds out whether mold is present, what kind, how far it has spread and where the moisture is coming from. Mold remediation is the work of removing the mold and fixing the moisture problem. Testing comes first so remediation is done right.' },
];

export const allFaqs: Faq[] = [...generalFaqs, ...moldTesting.faqs, ...moldRemediation.faqs, ...waterDamage.faqs];
