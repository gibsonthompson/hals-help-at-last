// Service area pages. Each city gets its own local context so the pages are
// genuinely useful (and quotable) rather than copies with the city name swapped.

export type Area = {
  slug: string;
  city: string;
  county: string;
  image: string;
  neighborhoods: string[];
  local: string[];
  commonIssues: string[];
};

export const areas: Area[] = [
  {
    slug: 'atlanta',
    city: 'Atlanta',
    county: 'Fulton County',
    image: 'atlanta-skyline',
    neighborhoods: ['Buckhead', 'Midtown', 'Virginia-Highland', 'Kirkwood', 'Grant Park', 'East Atlanta', 'West End', 'Morningside'],
    local: [
      'Atlanta has some of the oldest housing in the metro area, from early 1900s bungalows in Kirkwood and Grant Park to mid-century ranches across the city. Many sit on crawl spaces, have plaster walls and original plumbing, and have been through decades of Georgia summers.',
      'Those homes are where we see the most crawl space mold, slow plumbing leaks behind plaster and attic moisture from older roofs and ventilation. Newer intown construction brings its own issues, like HVAC condensate leaks in attic units and water intrusion around large windows.',
    ],
    commonIssues: ['Crawl space mold in older bungalows', 'Leaks behind plaster walls', 'Attic HVAC condensate overflows', 'Basement seepage after storms'],
  },
  {
    slug: 'marietta',
    city: 'Marietta',
    county: 'Cobb County',
    image: 'atlanta-bungalow-porch',
    neighborhoods: ['Marietta Square', 'East Cobb', 'Whitlock Heights', 'Powers Park', 'Indian Hills', 'Chimney Springs'],
    local: [
      'Marietta mixes historic homes near the Square with large subdivisions across East Cobb built mostly from the 1970s through the 1990s. Many of those homes are now old enough for original water heaters, supply lines and roofs to start failing.',
      'Finished basements are common in East Cobb, which means water from a heater or washer leak often soaks carpet, drywall and insulation before it is found.',
    ],
    commonIssues: ['Water heater and supply line failures', 'Finished basement water damage', 'Crawl space humidity', 'Bathroom and attic mold'],
  },
  {
    slug: 'roswell',
    city: 'Roswell',
    county: 'Fulton County',
    image: 'georgia-home-red-door',
    neighborhoods: ['Historic Roswell', 'Martins Landing', 'Horseshoe Bend', 'Willow Springs', 'Saddle Creek', 'Crabapple area'],
    local: [
      'Roswell sits along the Chattahoochee River with heavily wooded lots and rolling terrain. Shade and slope keep many homes damp on one side, and basements cut into hillsides take on groundwater after heavy rain.',
      'Large 1980s and 1990s homes in established neighborhoods often have multiple bathrooms, attic HVAC units and finished basements, all common sources of hidden water damage.',
    ],
    commonIssues: ['Hillside basement seepage', 'Shaded, damp exterior walls', 'Attic HVAC drain leaks', 'Mold in finished basements'],
  },
  {
    slug: 'alpharetta',
    city: 'Alpharetta',
    county: 'Fulton County',
    image: 'atlanta-modern-home',
    neighborhoods: ['Downtown Alpharetta', 'Windward', 'Avalon area', 'Crabapple', 'Brookside', 'Kimball Bridge'],
    local: [
      'Alpharetta is mostly newer construction, from 1990s subdivisions to recent builds around Avalon and downtown. Newer homes are tighter, which saves energy but also traps humidity when ventilation is not right.',
      'The water damage we see most here comes from second-floor laundry rooms, upstairs bathrooms and attic air handlers, where a small leak can travel through a ceiling before anyone notices.',
    ],
    commonIssues: ['Second-floor laundry leaks', 'Upstairs bathroom leaks into ceilings', 'Attic air handler overflows', 'Humidity in tight newer homes'],
  },
  {
    slug: 'sandy-springs',
    city: 'Sandy Springs',
    county: 'Fulton County',
    image: 'metro-atlanta-aerial',
    neighborhoods: ['Riverside', 'North Springs', 'Mount Vernon', 'Dunwoody Springs border', 'Hammond', 'Glenridge'],
    local: [
      'Sandy Springs has a large mix of single-family homes, townhomes and condos. In shared-wall buildings, a leak in one unit often shows up in the one below or next door, which makes finding the source and drying both units important.',
      'Older ranch homes on wooded lots near the river deal with damp crawl spaces and basements, while newer townhomes see water damage from stacked bathrooms and laundry.',
    ],
    commonIssues: ['Unit-to-unit leaks in condos and townhomes', 'Damp crawl spaces on wooded lots', 'Stacked bathroom leaks', 'Mold behind shared walls'],
  },
  {
    slug: 'decatur',
    city: 'Decatur',
    county: 'DeKalb County',
    image: 'atlanta-bungalow-porch',
    neighborhoods: ['Oakhurst', 'Winnona Park', 'Great Lakes', 'MAK Historic District', 'Clairemont-Great Lakes', 'Downtown Decatur'],
    local: [
      'Decatur is known for its historic bungalows and craftsman homes, many over 80 years old. They have character, and they have crawl spaces, older plumbing and additions built at different times with different materials.',
      'Where an old house meets a newer addition is a common spot for water to get in. Crawl space moisture and mold on old framing are the issues we find most often here.',
    ],
    commonIssues: ['Crawl space mold on old framing', 'Leaks where additions meet original walls', 'Aging cast iron and galvanized pipes', 'Musty smells in older homes'],
  },
  {
    slug: 'lawrenceville',
    city: 'Lawrenceville',
    county: 'Gwinnett County',
    image: 'georgia-home-red-door',
    neighborhoods: ['Downtown Lawrenceville', 'Collins Hill area', 'Hamilton Mill border', 'Sugarloaf area', 'Rhodes Jordan Park area', 'Alcovy area'],
    local: [
      'Lawrenceville has grown quickly, with a wide range of homes from older in-town houses to large subdivisions built in the last 30 years. Many have basements or slab foundations on Georgia red clay, which holds rainwater against foundation walls.',
      'Storm-driven basement water and leaks from aging water heaters in garages and basements are among the most common calls in Gwinnett.',
    ],
    commonIssues: ['Basement water after heavy rain', 'Water heater failures', 'Slab leaks', 'Mold in damp lower levels'],
  },
  {
    slug: 'duluth',
    city: 'Duluth',
    county: 'Gwinnett County',
    image: 'atlanta-modern-home',
    neighborhoods: ['Downtown Duluth', 'Sugarloaf Country Club', 'Berkeley Lake border', 'Pleasant Hill area', 'River Green', 'Hamilton Mill area'],
    local: [
      'Duluth neighborhoods range from 1980s subdivisions to newer homes and townhomes. Homes along the river side of town and around lakes tend to have higher crawl space and basement humidity.',
      'Many homes here have finished basements used as living space, so a basement leak is often also a carpet, drywall and furniture problem.',
    ],
    commonIssues: ['Finished basement leaks', 'Crawl space humidity near water', 'Laundry and dishwasher leaks', 'Bathroom mold'],
  },
  {
    slug: 'smyrna',
    city: 'Smyrna',
    county: 'Cobb County',
    image: 'atlanta-bungalow-porch',
    neighborhoods: ['Market Village area', 'Jonquil Park', 'Vinings border', 'Belmont', 'Forest Hills', 'Cumberland area'],
    local: [
      'Smyrna has a mix of 1950s and 1960s ranch homes and newer townhomes and infill houses. Older ranches often have original crawl spaces and aging plumbing, and many have been renovated over the years.',
      'Renovated homes can hide old problems. New flooring or drywall installed over a past leak or damp subfloor is a common source of mold we find during inspections.',
    ],
    commonIssues: ['Mold under renovated flooring', 'Crawl spaces under 1950s ranches', 'Aging supply lines', 'Townhome leaks between units'],
  },
  {
    slug: 'kennesaw',
    city: 'Kennesaw',
    county: 'Cobb County',
    image: 'georgia-home-red-door',
    neighborhoods: ['Downtown Kennesaw', 'Legacy Park', 'Brookstone', 'Pine Mountain area', 'Chastain area', 'Barrett Parkway area'],
    local: [
      'Kennesaw is mostly suburban subdivisions built from the 1980s onward, many with basements on sloped lots. As those homes age, original roofs, water heaters and plumbing fixtures are reaching the end of their life.',
      'Sloped lots also mean water from heavy storms is directed toward the uphill side of foundations, which shows up as wet basement walls and damp corners.',
    ],
    commonIssues: ['Wet basement walls on sloped lots', 'Aging roof leaks', 'Water heater failures', 'Mold in basement corners'],
  },
  {
    slug: 'dunwoody',
    city: 'Dunwoody',
    county: 'DeKalb County',
    image: 'metro-atlanta-aerial',
    neighborhoods: ['Dunwoody Village', 'Georgetown', 'Kingsley', 'Dunwoody North', 'Wynterhall', 'Perimeter area'],
    local: [
      'Dunwoody is largely 1970s and 1980s two-story homes with basements, along with townhomes and condos near Perimeter. Many homes have original bathrooms on the second floor, and failing tub and shower seals are a common source of ceiling damage below.',
      'Basements here often stay cool and humid through summer, so mold on stored items and the backs of finished walls is common.',
    ],
    commonIssues: ['Ceiling damage from upstairs bathrooms', 'Humid basements', 'Condo and townhome leaks', 'Mold behind finished basement walls'],
  },
  {
    slug: 'johns-creek',
    city: 'Johns Creek',
    county: 'Fulton County',
    image: 'atlanta-modern-home',
    neighborhoods: ['Country Club of the South', 'St. Ives', 'Medlock Bridge area', 'Seven Oaks', 'Shakerag', 'Ocee'],
    local: [
      'Johns Creek is made up of large, mostly 1990s and 2000s homes, many with multiple HVAC systems, several bathrooms and finished basements. More systems mean more places for a slow leak to start.',
      'Attic air handlers and second-floor plumbing are the leading causes of ceiling water damage we see in larger homes here.',
    ],
    commonIssues: ['Attic HVAC leaks', 'Multiple-bathroom leak sources', 'Finished basement damage', 'Humidity and mold in large homes'],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
// Name of the city's own photo (see the image prompt list). Falls back to a.image until it exists.
export const areaImageName = (a: Area) => `area-${a.slug}`;
export const areaPath = (slug: string) => `/service-areas/${slug}`;
