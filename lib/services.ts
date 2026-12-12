// Every service page is generated from this file.
// Structure per page: direct answer first (what AI engines quote), then signs, process, details, FAQs.

export type Faq = { q: string; a: string };
export type Step = { t: string; d: string };
export type Service = {
  slug: string;
  category: 'water' | 'mold';
  name: string;
  short: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  signsTitle: string;
  signs: string[];
  steps: Step[];
  detailTitle: string;
  detail: string[];
  faqs: Faq[];
  related: string[];
};

const N = "Hal's Help At Last";

export const services: Service[] = [
  // ======================= WATER =======================
  {
    slug: 'water-damage-restoration',
    category: 'water',
    name: 'Water Damage Restoration',
    short: 'Water removal, drying and repair after leaks, floods and plumbing failures.',
    image: 'water-damage-restoration-tear-out',
    imageAlt: 'Wall opened up to remove wet drywall and insulation after water damage',
    metaTitle: `Water Damage Restoration In Metro Atlanta | ${N}`,
    metaDescription: `24/7 water damage restoration across Metro Atlanta from ${N}. Water removal, structural drying, moisture mapping and mold prevention. Free estimates. Since 2005.`,
    answer: `${N} restores Metro Atlanta homes after water damage from leaks, burst pipes, appliance failures and storms. We remove the water, pull out materials that cannot be saved, dry the structure with commercial equipment, and verify with moisture readings that walls, floors and framing are fully dry so mold does not follow.`,
    intro: [
      'Water damage gets worse by the hour. Drywall wicks water upward, wood floors cup, insulation holds moisture against framing, and mold can start growing within 24 to 48 hours according to the EPA. The faster drying starts, the less has to be torn out.',
      'Because we also do mold testing and mold remediation, we look at every water job with mold in mind. That means checking behind walls and under floors for hidden moisture, not just drying what you can see.',
    ],
    signsTitle: 'Common Causes We Handle',
    signs: ['Burst or leaking pipes', 'Water heater failures', 'Washing machine and dishwasher leaks', 'Roof and window leaks', 'Toilet and sink overflows', 'Storm and groundwater intrusion'],
    steps: [
      { t: 'Inspect And Map', d: 'Find the source, then map how far water traveled with moisture meters, including inside walls.' },
      { t: 'Remove Water', d: 'Extract standing water and remove soaked materials that cannot be dried in place.' },
      { t: 'Dry The Structure', d: 'Set air movers and dehumidifiers sized to the space and monitor progress daily.' },
      { t: 'Verify Dry', d: 'Confirm with readings that materials are back to normal before anything is closed up.' },
    ],
    detailTitle: 'Why Drying Has To Be Measured, Not Guessed',
    detail: [
      'A wall can feel dry to the touch while the bottom of the drywall and the framing behind it are still wet. If it gets painted or closed up in that state, mold grows out of sight. We take readings at the start, during and at the end of every drying job and keep records you can hand to your insurance adjuster.',
      'Georgia humidity makes this harder. Summer air in Atlanta carries a lot of moisture, so open windows and box fans usually slow drying down instead of speeding it up. Proper dehumidification is what pulls water out of the structure.',
    ],
    faqs: [
      { q: 'How long does water damage restoration take?', a: 'Most residential drying takes three to five days once equipment is set. Larger losses or dense materials like hardwood and plaster can take longer. Moisture readings decide when drying is finished, not a set number of days.' },
      { q: 'Does homeowners insurance cover water damage in Georgia?', a: 'Most policies cover sudden and accidental water damage, like a burst pipe, but not slow leaks, wear and tear or flood water from outside. Check your policy and call your insurer early. Photos and moisture records from the cleanup help support a claim.' },
      { q: 'Can I dry water damage myself with fans?', a: 'Small surface spills, yes. Water that has soaked into drywall, subfloor or carpet pad usually needs commercial dehumidifiers and moisture monitoring, especially in Atlanta humidity, or it stays wet inside the wall and turns into mold.' },
      { q: 'Will water damage turn into mold?', a: 'It can. The EPA says mold can begin growing on wet materials within 24 to 48 hours. Fast extraction and verified drying is the best prevention, and a mold test afterward confirms nothing was missed.' },
    ],
    related: ['emergency-water-removal', 'structural-drying', 'mold-testing'],
  },
  {
    slug: 'emergency-water-removal',
    category: 'water',
    name: 'Emergency Water Removal',
    short: 'Open 24/7. Fast extraction of standing water to stop damage and mold before it starts.',
    image: 'emergency-water-removal',
    imageAlt: 'Water pouring from a faucet and flooding over a counter',
    metaTitle: `24/7 Emergency Water Removal In Metro Atlanta | ${N}`,
    metaDescription: `Fast water extraction for flooded rooms, basements and crawl spaces in Metro Atlanta. ${N} removes standing water and starts drying to stop mold.`,
    answer: `${N} provides 24/7 emergency water removal in Metro Atlanta for flooded rooms, basements and crawl spaces. We extract standing water with truck-mounted and portable equipment, pull up soaked carpet pad, and start drying right away so damage and mold growth stay as small as possible.`,
    intro: [
      'The first hours after a flood decide how big the job becomes. Standing water keeps feeding moisture into drywall, baseboards, cabinets and subfloor. Getting it out fast is the cheapest part of any water damage job.',
      'Our extraction is the first step of a full drying plan, not a mop-and-leave visit. Once the water is out, we set drying equipment and keep checking moisture until the structure is dry.',
    ],
    signsTitle: 'What To Do Before We Arrive',
    signs: ['Shut off water at the main valve', 'Turn off power to wet rooms if safe', 'Move furniture and rugs off wet floors', 'Take photos and video for insurance', 'Keep kids and pets out of the water', 'Do not use a household vacuum on water'],
    steps: [
      { t: 'Stop The Source', d: 'Confirm the water is shut off and the area is safe to work in.' },
      { t: 'Extract', d: 'Remove standing water from floors, carpet and pad with extraction equipment.' },
      { t: 'Remove Saturated Materials', d: 'Pull carpet pad, baseboards or drywall that will not dry in place.' },
      { t: 'Start Drying', d: 'Set dehumidifiers and air movers and begin daily moisture checks.' },
    ],
    detailTitle: 'Clean Water, Gray Water And Sewage Are Handled Differently',
    detail: [
      'Water from a supply line is usually clean when it first escapes. Water from a washing machine, dishwasher or toilet overflow carries contaminants, and sewage or outside flood water is considered heavily contaminated. Contaminated water means porous materials like carpet and drywall that it touched usually have to be removed rather than dried.',
      'We identify the water category at the start so the right materials are saved or removed, and you are not living with contamination hidden in a carpet pad.',
    ],
    faqs: [
      { q: 'How fast should water be removed after a flood?', a: 'As soon as possible. The EPA notes that mold can start growing within 24 to 48 hours on wet materials, and drywall and wood absorb more water every hour it sits.' },
      { q: 'Can wet carpet be saved?', a: 'Carpet soaked with clean water can often be dried and saved if the pad is replaced quickly. Carpet soaked with dirty water, sewage or flood water from outside generally needs to be removed.' },
      { q: 'Is it safe to stay in a house with water damage?', a: 'Usually, if the water was clean and power to wet areas is off. Sewage backups, ceiling sagging from water weight, or water near outlets are reasons to keep people out of those rooms until it is handled.' },
    ],
    related: ['water-damage-restoration', 'basement-water-damage', 'structural-drying'],
  },
  {
    slug: 'structural-drying',
    category: 'water',
    name: 'Structural Drying',
    short: 'Dehumidification and moisture monitoring to dry walls, subfloors and framing.',
    image: 'structural-drying-basement-walls',
    imageAlt: 'Basement room with moisture staining along the bottom of the walls',
    metaTitle: `Structural Drying And Dehumidification In Atlanta | ${N}`,
    metaDescription: `Professional structural drying in Metro Atlanta. ${N} dries walls, subfloors and framing with dehumidifiers and verified moisture readings to prevent mold.`,
    answer: `Structural drying is the process of removing moisture from inside building materials, not just their surface. ${N} uses commercial dehumidifiers, air movers and moisture meters to dry drywall, subfloor, framing and cabinets in Metro Atlanta homes, and keeps going until readings confirm the structure is dry.`,
    intro: [
      'After the visible water is gone, most of the moisture is still inside the house. Drywall, wood framing and subfloor can hold a surprising amount of water, and they release it slowly. Structural drying speeds that up and proves when it is finished.',
      'Done right, it saves walls, floors and cabinets that would otherwise be torn out. Done wrong, or skipped, it leaves moisture behind that turns into mold weeks later.',
    ],
    signsTitle: 'Signs Drying Is Not Finished',
    signs: ['Musty smell after a leak', 'Baseboards pulling away from walls', 'Hardwood floors cupping or crowning', 'Paint bubbling or peeling', 'Soft or stained drywall near the floor', 'Rooms that feel damp or clammy'],
    steps: [
      { t: 'Moisture Mapping', d: 'Readings across walls, floors and framing show exactly where water went.' },
      { t: 'Equipment Plan', d: 'Dehumidifiers and air movers are sized to the room and the amount of water.' },
      { t: 'Daily Monitoring', d: 'We track readings and adjust equipment until every area is trending dry.' },
      { t: 'Dry Standard Met', d: 'Materials are compared to unaffected areas of the house before we sign off.' },
    ],
    detailTitle: 'Why Atlanta Humidity Changes The Approach',
    detail: [
      'Atlanta has a humid subtropical climate, and summer outdoor air is often wetter than the air you are trying to dry. That is why opening windows rarely helps. Closed-room dehumidification pulls moisture out of the air so materials can release theirs.',
      'Older Atlanta homes with plaster walls, hardwood over plank subfloors and crawl spaces underneath dry differently from newer slab homes. We adjust the plan to the construction instead of using one setup for everything.',
    ],
    faqs: [
      { q: 'How do you know when a house is dry?', a: 'Moisture meter readings in affected materials are compared to the same materials in dry, unaffected parts of the house. When they match, drying is complete.' },
      { q: 'Can hardwood floors be saved after water damage?', a: 'Often, if drying starts quickly. Cupped boards can flatten as moisture comes out. Floors that stay wet too long or were soaked with contaminated water may need replacement.' },
      { q: 'Why is a dehumidifier better than fans?', a: 'Fans move air across surfaces, but the water has to go somewhere. Dehumidifiers remove it from the air, which lets wet materials keep releasing moisture. Both are used together in professional drying.' },
    ],
    related: ['water-damage-restoration', 'emergency-water-removal', 'mold-inspection'],
  },
  {
    slug: 'burst-pipe-cleanup',
    category: 'water',
    name: 'Burst Pipe Cleanup',
    short: 'Cleanup and drying after burst, frozen or leaking pipes inside walls and ceilings.',
    image: 'burst-pipe-leak',
    imageAlt: 'Water spraying from a burst pipe joint',
    metaTitle: `Burst Pipe Water Cleanup In Metro Atlanta | ${N}`,
    metaDescription: `Burst or frozen pipe cleanup in Metro Atlanta. ${N} removes water, opens and dries walls and ceilings, and checks for mold after pipe leaks.`,
    answer: `${N} cleans up after burst and leaking pipes in Metro Atlanta homes. Once your plumber repairs the pipe, we remove the water, open walls or ceilings where water is trapped, dry the framing and insulation, and check for mold so the hidden damage behind the leak is handled too.`,
    intro: [
      'Pipes in Atlanta most often fail during hard freezes, in exterior walls, attics and crawl spaces, or from age and corrosion in older homes. Either way, the water usually spreads inside walls and ceilings before anyone sees it.',
      'The pipe repair itself is a plumbing job. Everything the water touched after that is ours: drying, removing damaged materials and making sure nothing is left to grow mold.',
    ],
    signsTitle: 'Signs Of A Hidden Pipe Leak',
    signs: ['Water stains on ceilings or walls', 'Sound of running water with taps off', 'Unexplained jump in the water bill', 'Warped floors near a wall', 'Musty smell in one room', 'Damp spots in a crawl space'],
    steps: [
      { t: 'Coordinate The Repair', d: 'Water is shut off and the pipe is repaired by a licensed plumber.' },
      { t: 'Find The Spread', d: 'Moisture meters trace how far water moved inside walls, ceilings and floors.' },
      { t: 'Open And Dry', d: 'Small openings let air reach wet cavities so framing and insulation dry.' },
      { t: 'Check For Mold', d: 'Before closing up, we confirm there is no mold growth inside the cavity.' },
    ],
    detailTitle: 'Frozen Pipes In Atlanta',
    detail: [
      'Atlanta does not freeze often, which is exactly why pipes in exterior walls, attics and crawl spaces are rarely protected. During a hard freeze, those pipes can split and stay quiet until they thaw. Leaks often show up the day temperatures rise.',
      'If you had a freeze and notice stains, soft drywall or a musty smell days later, the pipe may have leaked into a wall slowly. Those slow leaks are where mold is most likely, so we check every cavity we open.',
    ],
    faqs: [
      { q: 'Who do I call first for a burst pipe, a plumber or a restoration company?', a: 'Shut off the main water valve first. Call a plumber to repair the pipe and a water damage company to start drying. Drying can begin as soon as the water is off.' },
      { q: 'Do walls have to be cut open after a pipe leak?', a: 'Not always. Small, controlled openings at the bottom of a wall are often enough to dry a cavity. Drywall soaked for a long time or with mold growth needs to be removed.' },
      { q: 'Is burst pipe damage covered by insurance?', a: 'Sudden pipe bursts are commonly covered under Georgia homeowners policies. Long-term slow leaks often are not. Check your policy and document everything before cleanup starts.' },
    ],
    related: ['water-damage-restoration', 'ceiling-water-damage', 'mold-remediation'],
  },
  {
    slug: 'basement-water-damage',
    category: 'water',
    name: 'Basement Water Damage',
    short: 'Cleanup and drying for wet and flooded basements, plus mold prevention.',
    image: 'basement-water-damage',
    imageAlt: 'Unfinished basement with block walls and exposed floor joists',
    metaTitle: `Basement Water Damage Cleanup In Metro Atlanta | ${N}`,
    metaDescription: `Wet or flooded basement in Metro Atlanta? ${N} removes water, dries finished and unfinished basements and checks for mold. Serving Atlanta homes since 2005.`,
    answer: `${N} cleans up and dries wet and flooded basements across Metro Atlanta. We extract water, remove soaked carpet, drywall and insulation where needed, dry the space with commercial dehumidifiers, and check for mold, which is common in basements because they stay damp long after the water is gone.`,
    intro: [
      'Basements flood from heavy rain, failed sump pumps, water heater and washer leaks, and groundwater pushing through block walls. Georgia red clay holds water against foundations, so wet basements after a storm are common around Atlanta.',
      'Finished basements are the hardest. Carpet, padding, drywall and insulation all hold water, and the space is already cooler and more humid than the rest of the house.',
    ],
    signsTitle: 'Common Basement Water Sources',
    signs: ['Heavy rain and poor grading', 'Failed or overwhelmed sump pump', 'Water heater leaks', 'Washing machine overflows', 'Seepage through block walls', 'Window well flooding'],
    steps: [
      { t: 'Extract', d: 'Pump and extract standing water from floors and carpet.' },
      { t: 'Remove Soaked Finishes', d: 'Pull carpet pad, wet drywall and insulation that will not dry in place.' },
      { t: 'Dehumidify', d: 'Run commercial dehumidifiers and air movers sized for below-grade space.' },
      { t: 'Inspect For Mold', d: 'Check walls, framing and stored items for mold before rebuilding.' },
    ],
    detailTitle: 'Why Basements Grow Mold So Easily',
    detail: [
      'Below-grade walls stay cool, and cool surfaces collect condensation in humid Atlanta summers. Add a water event and a basement can stay damp enough for mold for weeks. Cardboard boxes, carpet and the paper face of drywall are all food for mold.',
      'We dry to a measured standard and look for mold behind finished walls, so you are not rebuilding over a problem.',
    ],
    faqs: [
      { q: 'Should I remove wet basement carpet?', a: 'Carpet pad soaked in a basement almost always needs to be removed. The carpet itself can sometimes be dried if the water was clean and it is handled quickly.' },
      { q: 'How do I keep my basement from getting wet again?', a: 'Common fixes include better gutters and grading, a working sump pump with a backup, and running a dehumidifier. If water comes through the walls, a waterproofing contractor can address the foundation.' },
      { q: 'Can a wet basement cause mold upstairs?', a: 'Yes. Air moves up through a house, carrying moisture and mold spores from below. Fixing a damp basement often improves the air in the whole home.' },
    ],
    related: ['emergency-water-removal', 'structural-drying', 'mold-remediation'],
  },
  {
    slug: 'ceiling-water-damage',
    category: 'water',
    name: 'Ceiling Water Damage',
    short: 'Repairing stained, sagging and leaking ceilings from roof, attic and plumbing leaks.',
    image: 'ceiling-water-damage-stain',
    imageAlt: 'Ceiling with water stains and damaged paint',
    metaTitle: `Ceiling Water Damage Repair In Metro Atlanta | ${N}`,
    metaDescription: `Ceiling stains, sagging or leaks in Metro Atlanta? ${N} finds the source, dries the ceiling and attic, removes damaged drywall and checks for mold.`,
    answer: `${N} handles ceiling water damage in Metro Atlanta homes from roof leaks, upstairs bathrooms, HVAC condensate lines and attic plumbing. We find where the water came from, dry the ceiling and the space above it, remove drywall that cannot be saved, and check for mold before the ceiling is repaired.`,
    intro: [
      'A ceiling stain is the last thing to show up. By the time it appears, water has usually soaked insulation and framing above. Painting over the stain without drying above it traps the moisture and invites mold.',
      'In Atlanta, one of the most common culprits is the HVAC condensate line in the attic. It clogs, the drain pan overflows, and water runs into the ceiling below during the long cooling season.',
    ],
    signsTitle: 'Signs Of Ceiling Water Damage',
    signs: ['Brown or yellow ring stains', 'Sagging or bubbling drywall', 'Peeling ceiling paint', 'Dripping at light fixtures', 'Musty smell from upstairs', 'Damp attic insulation'],
    steps: [
      { t: 'Find The Source', d: 'Trace the leak to the roof, plumbing, or HVAC drain above.' },
      { t: 'Relieve And Remove', d: 'Safely drain sagging drywall and remove sections that cannot be dried.' },
      { t: 'Dry Above And Below', d: 'Dry insulation, joists and the attic or floor cavity above the ceiling.' },
      { t: 'Check For Mold', d: 'Inspect the framing and attic for mold before the ceiling is closed up.' },
    ],
    detailTitle: 'A Sagging Ceiling Is A Safety Issue',
    detail: [
      'Drywall soaked with water gets heavy and can come down without warning. If a ceiling is bulging, keep people out of the room, put a bucket under the low point and turn off power to any light fixture in that area.',
      'Once it is safe, we open the ceiling in a controlled way, dry what is above it and only replace what has to be replaced.',
    ],
    faqs: [
      { q: 'Can I just paint over a ceiling water stain?', a: 'Only after the leak is fixed and the ceiling and space above it are fully dry. Painting over a wet ceiling hides the problem and can trap mold.' },
      { q: 'Why is my ceiling leaking when it has not rained?', a: 'Common causes include an overflowing HVAC drain pan in the attic, an upstairs toilet or shower leak, or a leaking water line. We trace the source with moisture readings.' },
      { q: 'Does a water-stained ceiling mean mold?', a: 'Not always, but it is a common place for mold to start, especially in insulation and on the back of drywall. A mold test or inspection confirms it.' },
    ],
    related: ['burst-pipe-cleanup', 'attic-mold-removal', 'mold-testing'],
  },

  // ======================= MOLD =======================
  {
    slug: 'mold-testing',
    category: 'mold',
    name: 'Mold Testing',
    short: 'Air and surface sampling with independent lab analysis and clear results.',
    image: 'mold-testing-moisture-meter-bathroom',
    imageAlt: 'Technician using a moisture meter on a bathroom floor during a mold test',
    metaTitle: `Mold Testing In Metro Atlanta | ${N}`,
    metaDescription: `Professional mold testing in Metro Atlanta. ${N} takes air and surface samples, checks moisture and explains lab results in plain English. Testing homes since 2005.`,
    answer: `${N} provides mold testing for homes across Metro Atlanta. A technician inspects the areas of concern, takes moisture readings to find the water source, collects air or surface samples for an independent lab, and explains the results in plain English: whether you have a mold problem, how big it is and what to do next.`,
    intro: [
      'Mold testing answers the question most people actually have: is there a problem, or not? A musty smell, a past leak or a few spots on a wall can mean anything from nothing serious to growth hidden behind the drywall.',
      'Because we do both testing and remediation, our goal is an honest answer. If the results come back fine, we tell you that. If they show a problem, you get a clear scope instead of a guess.',
    ],
    signsTitle: 'When A Mold Test Makes Sense',
    signs: ['Musty smell that will not go away', 'Leak or flood in the past year', 'Spots on walls, ceilings or under sinks', 'Allergy symptoms that ease outside', 'Buying, selling or renting a home', 'Confirming mold is gone after cleanup'],
    steps: [
      { t: 'Walkthrough', d: 'We walk the areas you are worried about and look for visible growth and water damage.' },
      { t: 'Moisture Readings', d: 'Meters find wet materials and point to the water source behind the problem.' },
      { t: 'Sampling', d: 'Air or surface samples are collected and sent to an independent lab.' },
      { t: 'Plain-English Results', d: 'You get the results explained, with a clear next step or a clean bill of health.' },
    ],
    detailTitle: 'Air Samples Versus Surface Samples',
    detail: [
      'Air samples compare the mold spores inside your home to a sample taken outdoors. Indoor levels well above outdoor levels, or types that are not present outside, point to an indoor source. Surface samples, like swabs or tape lifts, identify what a specific visible growth is.',
      'Which one you need depends on the question. A smell with nothing visible usually calls for air sampling. A visible spot you want identified calls for a surface sample. We recommend the right mix rather than selling the biggest package.',
    ],
    faqs: [
      { q: 'How much does mold testing cost in Atlanta?', a: `Pricing depends on how many samples are needed. ${N} offers affordable flat-rate mold testing. Call or request a quote and we will tell you the price before the visit.` },
      { q: 'How long do mold test results take?', a: 'Lab results typically come back within a few business days of sampling. We walk you through them as soon as they arrive.' },
      { q: 'Do I need a mold test if I can already see mold?', a: 'Visible mold confirms there is a problem, but not how far it has spread behind walls or where the moisture is coming from. Testing answers those questions so any remediation is the right size.' },
      { q: 'Can mold make you sick?', a: 'According to the EPA and CDC, mold exposure can cause allergy-like symptoms such as sneezing, runny nose, red eyes and skin rash, and can trigger asthma attacks in sensitive people. Anyone with health concerns should talk to a doctor.' },
    ],
    related: ['mold-inspection', 'mold-remediation', 'black-mold-removal'],
  },
  {
    slug: 'mold-inspection',
    category: 'mold',
    name: 'Mold Inspection',
    short: 'A full-home visual and moisture inspection to find mold and its cause.',
    image: 'mold-inspection-window',
    imageAlt: 'Inspector checking a window frame for moisture during a mold inspection',
    metaTitle: `Mold Inspection In Metro Atlanta | ${N}`,
    metaDescription: `Whole-home mold inspection in Metro Atlanta. ${N} checks attics, crawl spaces, bathrooms and HVAC for mold and moisture and gives you a clear written report.`,
    answer: `A mold inspection from ${N} is a room-by-room check of a Metro Atlanta home for visible mold, water damage and moisture problems. We inspect bathrooms, kitchens, basements, crawl spaces, attics and HVAC areas, use moisture meters to find hidden water, and give you a written summary of what we found and what to do about it.`,
    intro: [
      'Testing tells you what is in the air or on a surface. Inspection tells you where the problem is and why it is there. Most people need both, and they are usually done in the same visit.',
      'Mold always follows moisture. An inspection focuses on finding that moisture: a slow leak, condensation in a crawl space, a bathroom fan that vents into the attic, or an HVAC drain that backs up.',
    ],
    signsTitle: 'What We Inspect',
    signs: ['Bathrooms and under sinks', 'Kitchen and laundry areas', 'Basements and crawl spaces', 'Attic sheathing and insulation', 'HVAC closets and ductwork areas', 'Windows, doors and exterior walls'],
    steps: [
      { t: 'History', d: 'We ask about past leaks, smells, symptoms and repairs to know where to look.' },
      { t: 'Room By Room', d: 'Visual inspection of living areas, wet areas, attic and crawl space.' },
      { t: 'Moisture Check', d: 'Meters find wet drywall, framing and subfloor that you cannot see.' },
      { t: 'Written Findings', d: 'A clear summary of problem areas, likely causes and recommended next steps.' },
    ],
    detailTitle: 'Real Estate Mold Inspections',
    detail: [
      'Buying or selling a home in Atlanta often turns up a question about mold, especially with crawl spaces and older homes. A focused inspection and test gives buyers and sellers facts to negotiate with instead of guesses.',
      'We keep findings factual and specific: where, how much and why. That is what agents, buyers and sellers need to make a decision.',
    ],
    faqs: [
      { q: 'What is the difference between mold inspection and mold testing?', a: 'Inspection is a visual and moisture check that finds where mold is and why. Testing is sampling analyzed by a lab that tells you what kind of mold and how much. They are often done together.' },
      { q: 'How long does a mold inspection take?', a: 'Most homes take one to two hours depending on size, access to the attic and crawl space, and how many areas need a close look.' },
      { q: 'Should I get a mold inspection before buying a house?', a: 'It is worth it if there are signs of past water damage, a musty smell, a damp crawl space or a basement. Standard home inspections usually do not include mold testing.' },
    ],
    related: ['mold-testing', 'crawl-space-mold-removal', 'attic-mold-removal'],
  },
  {
    slug: 'mold-remediation',
    category: 'mold',
    name: 'Mold Remediation',
    short: 'Containment, removal, cleaning and drying, plus fixing the moisture source.',
    image: 'mold-remediation-wall-mold',
    imageAlt: 'White wall covered in dark mold growth',
    metaTitle: `Mold Remediation And Mold Removal In Metro Atlanta | ${N}`,
    metaDescription: `Mold remediation in Metro Atlanta from ${N}. Containment, HEPA air filtration, removal of contaminated materials and moisture correction so mold does not come back.`,
    answer: `${N} performs mold remediation in Metro Atlanta homes. We contain the affected area so spores do not spread, run HEPA air filtration, remove contaminated materials that cannot be cleaned, clean and treat what can be saved, dry everything, and fix the moisture problem that caused the growth so the mold does not come back.`,
    intro: [
      'Remediation is not spraying a wall and leaving. Mold that is disturbed without containment releases spores into the rest of the house. And mold that is removed without fixing the moisture source grows right back.',
      'Every remediation we do starts with knowing exactly what we are dealing with, from testing or inspection, and ends with the area dry and the cause corrected.',
    ],
    signsTitle: 'Common Places We Remove Mold',
    signs: ['Bathrooms and shower walls', 'Under kitchen and bath sinks', 'Basements and finished lower levels', 'Crawl space framing and subfloor', 'Attic sheathing', 'Behind drywall after leaks'],
    steps: [
      { t: 'Contain', d: 'Plastic barriers and negative air pressure keep spores out of clean areas.' },
      { t: 'Filter The Air', d: 'HEPA air scrubbers capture spores released during the work.' },
      { t: 'Remove And Clean', d: 'Remove porous materials with growth, then clean and treat framing and surfaces.' },
      { t: 'Dry And Correct', d: 'Dry the area and fix the moisture source behind the problem.' },
      { t: 'Confirm', d: 'Post-remediation testing is available to confirm the area is clean.' },
    ],
    detailTitle: 'When To Call A Professional',
    detail: [
      'The EPA suggests homeowners can often clean small areas of mold on hard surfaces themselves. Larger areas, roughly more than 10 square feet, mold inside walls or HVAC systems, and mold caused by sewage or contaminated water should be handled by a professional.',
      'Bleach is not the answer for most household mold. The EPA does not recommend it as a routine cleaner for mold, and it does nothing for mold growing inside drywall or wood. Porous materials with growth usually have to be removed.',
    ],
    faqs: [
      { q: 'How much does mold remediation cost?', a: 'It depends on how much area is affected, where it is, and which materials have to be removed. We give a written quote after testing or inspection so you know the price before any work starts.' },
      { q: 'Will the mold come back after remediation?', a: 'Mold returns when moisture returns. Finding and correcting the moisture source is part of every job, which is what keeps mold from coming back.' },
      { q: 'Do I need to leave my home during mold remediation?', a: 'Usually not. Containment keeps the work area sealed off. For large jobs, or for people with asthma or other health sensitivities, we will tell you up front if staying elsewhere makes sense.' },
      { q: 'How long does mold remediation take?', a: 'Small jobs like a single bathroom or under-sink area often take a day. Larger areas such as a basement or crawl space can take several days including drying.' },
    ],
    related: ['mold-testing', 'black-mold-removal', 'crawl-space-mold-removal'],
  },
  {
    slug: 'black-mold-removal',
    category: 'mold',
    name: 'Black Mold Removal',
    short: 'Safe removal of dark mold growth with containment and lab confirmation.',
    image: 'black-mold-on-wall',
    imageAlt: 'Dark black mold spreading across a painted wall',
    metaTitle: `Black Mold Removal In Metro Atlanta | ${N}`,
    metaDescription: `Black mold removal in Metro Atlanta. ${N} tests dark mold growth, removes it safely with containment and HEPA filtration, and fixes the moisture causing it.`,
    answer: `${N} removes black mold from Metro Atlanta homes using containment, HEPA air filtration and removal of contaminated materials. Not all black-looking mold is Stachybotrys, the species people usually mean by "black mold," so we can test to identify it, then remove it safely and correct the moisture that let it grow.`,
    intro: [
      'Many molds look black or dark green. Stachybotrys chartarum, the one commonly called black mold, grows on materials that stay wet for a long time, like drywall after an unnoticed leak. Other dark molds are more common and grow faster.',
      'The CDC advises that all mold should be treated the same way regardless of type: remove it and fix the moisture. Identifying the species mostly matters for peace of mind and for documentation.',
    ],
    signsTitle: 'Where Black Mold Shows Up',
    signs: ['Drywall after a slow leak', 'Behind toilets and under sinks', 'Basement walls and boxes', 'Around leaking windows', 'Under flooring after water damage', 'Bathroom ceilings with poor ventilation'],
    steps: [
      { t: 'Identify', d: 'Optional surface sampling confirms what the growth is.' },
      { t: 'Contain', d: 'Seal the area and set negative air so spores stay put.' },
      { t: 'Remove', d: 'Bag and remove drywall, insulation or flooring with growth.' },
      { t: 'Clean And Dry', d: 'Clean framing, dry the area and fix the water source.' },
    ],
    detailTitle: 'Do Not Scrub Or Sand Black Mold',
    detail: [
      'Scrubbing, sanding or tearing out moldy drywall without containment throws spores into the air and spreads them through the house, often through the HVAC system. If you have more than a small patch, leave it alone and keep the area closed off until it can be removed properly.',
      'Running the HVAC with an open moldy wall cavity nearby can carry spores into ductwork, which turns a one-room problem into a whole-house one.',
    ],
    faqs: [
      { q: 'Is black mold dangerous?', a: 'According to the CDC, people sensitive to mold can have symptoms like stuffy nose, wheezing and red or itchy eyes, and people with asthma or weakened immune systems can have more serious reactions. The CDC recommends removing any mold growth regardless of color or type.' },
      { q: 'How do I know if it is black mold?', a: 'You cannot tell the species by looking. A surface sample analyzed by a lab identifies it.' },
      { q: 'Can I remove black mold myself?', a: 'Small spots on hard, non-porous surfaces can often be cleaned. Growth on drywall, wood, or larger than about 10 square feet should be handled with professional containment.' },
    ],
    related: ['mold-remediation', 'mold-testing', 'water-damage-restoration'],
  },
  {
    slug: 'crawl-space-mold-removal',
    category: 'mold',
    name: 'Crawl Space Mold Removal',
    short: 'Removing mold from crawl space framing and subfloor, and fixing the dampness behind it.',
    image: 'crawl-space-mold-inspection',
    imageAlt: 'Technician inspecting a crawl space access opening on the side of a house',
    metaTitle: `Crawl Space Mold Removal In Metro Atlanta | ${N}`,
    metaDescription: `Crawl space mold removal in Metro Atlanta. ${N} cleans mold from joists and subfloor and addresses the moisture that causes it in humid Georgia crawl spaces.`,
    answer: `${N} removes mold from crawl spaces in Metro Atlanta homes. We inspect the joists, subfloor and sill plates, clean and treat mold growth, remove contaminated insulation, and address the moisture source, which in Georgia is most often humid outdoor air and damp soil under the house.`,
    intro: [
      'Crawl spaces are one of the most common places for mold in Atlanta homes. Humid summer air enters through vents and hits the cooler wood under the house, condensation forms, and mold grows on joists and the underside of the subfloor.',
      'Because air from the crawl space rises into the living space, crawl space mold can affect the smell and air quality of the whole home.',
    ],
    signsTitle: 'Signs Of Crawl Space Mold',
    signs: ['Musty smell on the main floor', 'Sagging or soft floors', 'Insulation hanging or falling down', 'Standing water or wet soil', 'White or dark growth on joists', 'High humidity inside the house'],
    steps: [
      { t: 'Inspect', d: 'Check framing, subfloor, insulation, vapor barrier and moisture levels.' },
      { t: 'Remove Contaminated Material', d: 'Bag and remove wet or moldy insulation and debris.' },
      { t: 'Clean And Treat', d: 'Clean mold from joists and subfloor and treat the wood.' },
      { t: 'Control Moisture', d: 'Recommend and coordinate fixes like vapor barriers or dehumidification.' },
    ],
    detailTitle: 'Why Atlanta Crawl Spaces Get Moldy',
    detail: [
      'Vented crawl spaces were designed to let air dry them out. In a humid climate like Atlanta, summer air is often wetter than the crawl space, so vents bring moisture in instead of out. Bare soil adds even more.',
      'Removing the mold is only half the job. Without controlling crawl space humidity, it returns. We will tell you plainly what the moisture source is and what it takes to fix it.',
    ],
    faqs: [
      { q: 'Is crawl space mold common in Georgia?', a: 'Yes. Georgia humidity, vented crawl spaces and damp soil make crawl space mold one of the most common mold problems in Atlanta homes.' },
      { q: 'Can crawl space mold affect the air in my house?', a: 'Yes. Air from a crawl space moves up into the living space, carrying moisture, odors and mold spores with it.' },
      { q: 'Do I need to replace my crawl space insulation?', a: 'Insulation that is wet, sagging or has mold growth usually needs to be removed. Dry, intact insulation can often stay.' },
    ],
    related: ['mold-inspection', 'mold-remediation', 'basement-water-damage'],
  },
  {
    slug: 'attic-mold-removal',
    category: 'mold',
    name: 'Attic Mold Removal',
    short: 'Cleaning mold from roof sheathing and rafters and fixing attic ventilation and leaks.',
    image: 'attic-mold-growth',
    imageAlt: 'Close-up of mold growing on a building surface',
    metaTitle: `Attic Mold Removal In Metro Atlanta | ${N}`,
    metaDescription: `Attic mold removal in Metro Atlanta. ${N} removes mold from roof sheathing and rafters and finds the cause, from roof leaks to bathroom fans venting into the attic.`,
    answer: `${N} removes attic mold in Metro Atlanta homes. We inspect roof sheathing, rafters and insulation, clean and treat mold growth, remove contaminated insulation where needed, and identify the cause, which is usually a roof leak, poor ventilation, or bathroom and kitchen fans that vent into the attic instead of outside.`,
    intro: [
      'Attic mold usually shows up as dark staining on the underside of the roof decking, often in a pattern that follows rafters. It is rarely visible from the living space until it is widespread.',
      'In Atlanta, attics also hold HVAC equipment and condensate lines. A clogged drain pan can soak insulation for weeks before anyone notices.',
    ],
    signsTitle: 'Common Causes Of Attic Mold',
    signs: ['Roof leaks around flashing and vents', 'Bathroom fans venting into the attic', 'Blocked soffit vents', 'HVAC condensate overflow', 'Missing or poor insulation', 'Kitchen exhaust venting into the attic'],
    steps: [
      { t: 'Inspect', d: 'Check sheathing, rafters, insulation and ventilation for growth and moisture.' },
      { t: 'Contain', d: 'Protect the living space below from dust and spores during work.' },
      { t: 'Remove And Clean', d: 'Remove affected insulation and clean and treat the wood surfaces.' },
      { t: 'Fix The Cause', d: 'Identify the ventilation or leak problem and coordinate the repair.' },
    ],
    detailTitle: 'Bathroom Fans And Attic Mold',
    detail: [
      'One of the most common causes of attic mold is a bathroom exhaust fan that dumps warm, wet air into the attic instead of through the roof or a wall. Over months, that moisture condenses on cold roof decking and mold grows around the fan.',
      'Rerouting the duct outside is usually a simple fix, and it is what keeps the mold from coming back after cleaning.',
    ],
    faqs: [
      { q: 'Is attic mold a big deal?', a: 'It can damage roof sheathing over time and is a sign of an ongoing moisture problem. It also comes up in real estate inspections. It is best handled before it spreads.' },
      { q: 'Does attic mold affect the air in my house?', a: 'Attics are usually more separated from living space than crawl spaces, but air leaks around lights, attic hatches and ductwork can carry spores and odors down.' },
      { q: 'Will a new roof fix attic mold?', a: 'Only if the roof was the cause. Mold from ventilation or bathroom fans will come back on new sheathing unless the airflow problem is fixed.' },
    ],
    related: ['mold-inspection', 'ceiling-water-damage', 'mold-remediation'],
  },
];

export const waterServices = services.filter((s) => s.category === 'water');
export const moldServices = services.filter((s) => s.category === 'mold');
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicePath = (slug: string) => `/services/${slug}`;
