// Homeowner guides. These answer the exact questions people ask ChatGPT and Google,
// which is how a local company gets cited in AI answers.

export type Guide = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  answer: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  related: string[]; // service slugs
};

const N = "Hal's Help At Last";

export const guides: Guide[] = [
  {
    slug: 'signs-of-mold-in-your-house',
    title: 'Signs Of Mold In Your House',
    description: 'The most common signs of mold in a home, where it hides, and when to get it tested.',
    image: 'technician-checking-baseboard-moisture',
    imageAlt: 'Technician checking a baseboard for moisture',
    answer: 'The most common signs of mold in a house are a musty or earthy smell, visible spots or discoloration, water stains or past leaks, peeling paint or warped drywall, and allergy-like symptoms that improve when you leave home. Mold is often hidden in crawl spaces, attics, behind drywall and under sinks.',
    sections: [
      { h: 'The Smell Comes First', p: ['A musty, earthy odor is often the earliest sign, especially when it is stronger in one room, after rain, or when the HVAC first turns on. In Atlanta homes, a smell that is strongest on the main floor often points to the crawl space below.'] },
      { h: 'Visible Signs', p: ['Mold can look black, green, gray, white or even orange. It often appears as clusters of small spots that spread.'], list: ['Spots on bathroom ceilings and grout', 'Dark staining under sinks', 'Discoloration at the bottom of drywall', 'Fuzzy growth on stored items in basements', 'Staining on attic roof decking', 'Growth around window frames'] },
      { h: 'Water Clues', p: ['Mold needs moisture. Any past leak, flood, ceiling stain, warped floor or peeling paint is a reason to look closer, even if the leak was fixed.'] },
      { h: 'When To Get A Mold Test', p: ['If you smell mold but cannot find it, had water damage in the last year, or are buying or selling a home, a professional mold test is the fastest way to get a clear answer.'] },
    ],
    related: ['mold-testing', 'mold-inspection', 'crawl-space-mold-removal'],
  },
  {
    slug: 'what-to-do-after-water-damage',
    title: 'What To Do After Water Damage In Your Home',
    description: 'A step-by-step checklist for the first hours after a leak, burst pipe or flood.',
    image: 'burst-pipe-leak',
    imageAlt: 'Water spraying from a broken pipe',
    answer: 'After water damage, shut off the water source, turn off power to wet areas if it is safe, move belongings out of the water, document everything with photos for insurance, and call a water damage professional to start drying within 24 to 48 hours, before mold has a chance to grow.',
    sections: [
      { h: 'First 30 Minutes', p: ['Safety and stopping the water come before anything else.'], list: ['Shut off the main water valve', 'Turn off power to wet rooms at the breaker', 'Stay out of rooms with sagging ceilings', 'Move furniture, rugs and electronics out of water'] },
      { h: 'Document For Insurance', p: ['Take photos and video of the water, the source, and damaged items before cleanup starts. Most Georgia homeowners policies cover sudden water damage like a burst pipe, but not long-term leaks or outside flood water. Call your insurer early.'] },
      { h: 'Start Drying Fast', p: ['The EPA notes mold can begin to grow within 24 to 48 hours on wet materials. Fans alone rarely dry the inside of walls, especially in Atlanta humidity. Professional dehumidifiers and moisture readings are what confirm the structure is truly dry.'] },
      { h: 'Check For Mold Afterward', p: ['If the water sat for more than a day or two, or you notice a musty smell weeks later, have the area checked for mold before it spreads.'] },
    ],
    related: ['emergency-water-removal', 'water-damage-restoration', 'structural-drying'],
  },
  {
    slug: 'mold-testing-cost-atlanta',
    title: 'How Much Does Mold Testing Cost In Atlanta?',
    description: 'What affects the price of a mold test, what you should get for it, and how to avoid overpaying.',
    image: 'mold-testing-moisture-meter-bathroom',
    imageAlt: 'Mold test in progress with a moisture meter',
    answer: `Mold testing prices in Atlanta vary mainly with the number of samples taken and whether a full inspection is included. A good test should include a visual inspection, moisture readings, samples analyzed by an independent lab, and a plain-English explanation of results. ${N} offers affordable flat-rate mold testing across Metro Atlanta.`,
    sections: [
      { h: 'What Drives The Price', p: ['Most of the cost of a mold test is lab analysis and the time on site.'], list: ['Number of air or surface samples', 'Size of the home and areas tested', 'Whether a full inspection is included', 'Rush lab turnaround'] },
      { h: 'What A Test Should Include', p: ['A test without moisture readings only tells half the story. Mold follows water, so a good test should point to where the moisture is coming from, not just whether spores are present.'] },
      { h: 'Watch For Conflicts Of Interest', p: ['Ask whether results are analyzed by an independent lab, and whether the company will tell you plainly when there is no problem. Testing should give you facts, not a sales pitch.'] },
      { h: 'Is Testing Worth It?', p: ['If it prevents an unnecessary remediation, or catches hidden growth early, yes. It is also useful for real estate transactions and for confirming a remediation worked.'] },
    ],
    related: ['mold-testing', 'mold-inspection', 'mold-remediation'],
  },
  {
    slug: 'crawl-space-mold-georgia',
    title: 'Why Crawl Space Mold Is So Common In Georgia',
    description: 'How Georgia humidity and vented crawl spaces create mold, and what actually fixes it.',
    image: 'crawl-space-mold-inspection',
    imageAlt: 'Crawl space access on the side of a home',
    answer: 'Crawl space mold is common in Georgia because humid summer air enters through crawl space vents and condenses on the cooler wood under the house, while damp soil adds even more moisture. Fixing it means removing the mold and controlling crawl space humidity, usually with a vapor barrier and dehumidification.',
    sections: [
      { h: 'The Vent Problem', p: ['Crawl space vents were meant to let air dry the space. In a humid climate like Atlanta, outdoor summer air is often wetter than the crawl space, so vents bring moisture in.'] },
      { h: 'What It Does To Your Home', p: ['Crawl space air rises into the living space. Moisture, musty odors and mold spores from under the house can affect the whole home.'], list: ['Musty smell on the main floor', 'Sagging insulation', 'Soft or bouncy floors', 'Higher indoor humidity'] },
      { h: 'How It Gets Fixed', p: ['Remove contaminated insulation, clean and treat mold on joists and subfloor, then control humidity with a vapor barrier over the soil and dehumidification. Without the moisture control, the mold comes back.'] },
    ],
    related: ['crawl-space-mold-removal', 'mold-inspection', 'mold-testing'],
  },
  {
    slug: 'is-black-mold-dangerous',
    title: 'Is Black Mold Dangerous?',
    description: 'What black mold is, what the CDC says about health effects, and how it should be removed.',
    image: 'black-mold-on-wall',
    imageAlt: 'Dark mold on a wall',
    answer: 'According to the CDC, mold exposure can cause symptoms like stuffy nose, wheezing and itchy eyes in sensitive people, and more serious reactions in people with asthma or weakened immune systems. The CDC recommends removing all indoor mold regardless of type. "Black mold" usually refers to Stachybotrys, but many common molds also look black.',
    sections: [
      { h: 'Not All Black Mold Is Stachybotrys', p: ['Color does not identify a species. Many common household molds are dark. Only lab analysis of a sample can tell you what it is.'] },
      { h: 'Who Is Most Affected', p: ['People with allergies, asthma, other lung conditions or weakened immune systems are most likely to react to mold. If you have health concerns, talk to a doctor.'] },
      { h: 'How It Should Be Removed', p: ['Small spots on hard surfaces can usually be cleaned. Growth on drywall or wood, or larger than about 10 square feet, should be removed with containment and HEPA filtration so spores do not spread through the house.'] },
    ],
    related: ['black-mold-removal', 'mold-testing', 'mold-remediation'],
  },
  {
    slug: 'does-insurance-cover-water-damage-georgia',
    title: 'Does Homeowners Insurance Cover Water Damage In Georgia?',
    description: 'What is usually covered, what usually is not, and how to document a water damage claim.',
    image: 'ceiling-water-damage-stain',
    imageAlt: 'Water-stained ceiling',
    answer: 'Most Georgia homeowners insurance policies cover sudden and accidental water damage, such as a burst pipe or appliance failure. They usually do not cover gradual leaks, poor maintenance, or flood water from outside, which needs separate flood insurance. Coverage for resulting mold is often limited. Always check your own policy.',
    sections: [
      { h: 'Usually Covered', p: ['Sudden events are what standard policies are built for.'], list: ['Burst pipes', 'Water heater ruptures', 'Washing machine hose failures', 'Sudden roof leaks from storm damage'] },
      { h: 'Usually Not Covered', p: ['Damage that happened slowly or came from outside the house is the most common reason claims are denied.'], list: ['Slow leaks over weeks or months', 'Flood water from outside', 'Wear and tear or lack of maintenance', 'Groundwater seepage'] },
      { h: 'How To Document A Claim', p: ['Photograph the source and the damage before cleanup, keep damaged items until the adjuster sees them if possible, and keep moisture readings and drying records from your restoration company. Those records show the damage was addressed promptly.'] },
    ],
    related: ['water-damage-restoration', 'burst-pipe-cleanup', 'emergency-water-removal'],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
// Name of the guide's own photo (see the image prompt list). Falls back to g.image until it exists.
export const guideImageName = (g: Guide) => `guide-${g.slug}`;
export const guidePath = (slug: string) => `/guides/${slug}`;
