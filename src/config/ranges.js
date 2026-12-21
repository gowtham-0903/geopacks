import { bottleRows, roundJarRows, squareJarRows, waterPreforms, juiceAndCsdPreforms, roppPreforms, jarPreforms } from './products.js';

const bottlesFor = (use) => bottleRows.filter((row) => row.type.endsWith('(' + use + ')'));

export const preformGroups = [
  { title: 'Water preforms', rows: waterPreforms },
  { title: 'Juice and CSD preforms', rows: juiceAndCsdPreforms },
  { title: 'ROPP preforms', rows: roppPreforms },
  { title: 'Jar preforms', rows: jarPreforms },
];

// One entry per distinct buying decision. Catalogue rows stay in products.js.
export const ranges = [
  {
    slug: 'pet-edible-oil-bottles', name: 'Edible oil bottles', type: 'PET Bottles',
    title: 'Edible Oil PET Bottles | 250 ml, 500 ml & 1 L',
    heading: 'PET bottles for edible oil',
    description: 'Compare 250 ml, 500 ml and 1 litre PET oil bottles from Pollachi. Check bottle weights and request a bulk quote for delivery in Tamil Nadu or Kerala.',
    summary: 'Compare five round bottle options for coconut oil and other edible oils.',
    intro: 'Geopacks makes round PET oil bottles in 250 ml, 500 ml and 1 litre sizes. If you already pack coconut, groundnut or sesame oil, start with the weight of your empty bottle and your current cap.',
    groups: [{ title: 'Oil bottle sizes and weights', rows: bottlesFor('Oil') }],
    tip: 'Weigh an empty bottle without the cap or label. Send the weight, a photo of the neck and your delivery PIN so we can compare the closest option.',
    questions: [
      ['Which 500 ml oil bottles can I order?', 'The catalogue lists 19.5 g and 33 g round bottles. Both hold 500 ml. Check the neck finish, cap fit, label area and how the filled bottle handles on your line before choosing a weight.'],
      ['Do you supply 1 litre coconut oil bottles to Kerala?', 'We take enquiries for the 34 g and 48 g versions from Kerala and Tamil Nadu. Share the delivery PIN, order size and cap requirement to check availability and freight from Pollachi.'],
      ['Can I reuse my existing pourer cap?', 'Please send the cap drawing or a sample of your bottle and closure. We need to compare the thread, seal and insert before confirming a match.'],
    ],
    related: ['pet-caps-closures', 'custom-pet-bottles'],
  },
  {
    slug: 'pet-water-bottles', name: 'Water bottles', type: 'PET Bottles',
    title: 'PET Water Bottle Manufacturer | 300 ml to 2 L',
    heading: 'Empty PET bottles for packaged drinking water',
    description: 'Source empty 300 ml, 500 ml, 1 L and 2 L PET water bottles from Pollachi, Tamil Nadu. Compare weights or check preforms for in-house blowing.',
    summary: 'Find 300 ml to 2 litre empty bottles for packaged drinking water plants.',
    intro: 'Geopacks supplies empty PET bottles for water bottling plants. The 300 ml and 500 ml options have a listed 28 mm neck. For 1 litre and 2 litre bottles, check the neck with us before ordering caps.',
    groups: [{ title: 'Packaged water bottle specifications', rows: bottlesFor('Water') }],
    tip: 'Tell us your cap specification, number of bottles per dispatch and delivery PIN. Include the label dimensions if you need to keep an existing label.',
    questions: [
      ['What is the weight of a 500 ml water bottle?', 'Our listed 500 ml round water bottle weighs 13 g and has a 28 mm neck. Please check the thread and tamper band with your cap supplier.'],
      ['Should a water plant order bottles or preforms?', 'Order finished bottles if you fill them directly. If you blow bottles at your plant, send your mould details, preform weight and neck specification for a preform quote.'],
      ['Can you quote for regular dispatches?', 'Yes. Include the quantity per delivery, frequency and destination. We check production and transport options for that schedule before confirming dates.'],
    ],
    related: ['pet-preforms', 'pet-caps-closures'],
  },
  {
    slug: 'pet-juice-bottles', name: 'Juice bottles', type: 'PET Bottles',
    title: 'PET Juice Bottles | 200 ml, 500 ml, 600 ml & 1 L',
    heading: 'PET juice bottles for beverage brands',
    description: 'Compare four 28 mm neck PET juice bottles from 200 ml to 1 litre. Send your beverage type, filling conditions and quantity to Geopacks in Pollachi.',
    summary: 'Compare 200 ml, 500 ml, 600 ml and 1 litre juice bottles with a 28 mm neck.',
    intro: 'Geopacks makes round PET juice bottles in four sizes. All four list a 28 mm neck. Tell us how you fill and close the bottle so we can check the pack against your process.',
    groups: [{ title: 'Juice bottle sizes and necks', rows: bottlesFor('Juice') }],
    tip: 'Include the beverage type, filling temperature, any carbonation, cap sample and label dimensions. Describe pulp or fruit pieces that need to pass through the opening.',
    questions: [
      ['What changes between the 500 ml and 600 ml bottles?', 'Both are listed at 22.5 g with a 28 mm neck. The capacities differ, so check bottle height and label dimensions against your existing equipment.'],
      ['Can I use a standard juice bottle for hot filling?', 'Capacity and neck diameter alone cannot establish hot-fill suitability. Share your actual process, filling temperature and cooling method for a technical review before a trial.'],
      ['Do you supply preforms for carbonated drinks?', 'We list short-neck and long-neck options for juice and carbonated soft drinks (CSD). Confirm the preform, mould and pressure requirements for the finished pack with our team.'],
    ],
    related: ['pet-preforms', 'custom-pet-bottles'],
  },
  {
    slug: 'pet-ghee-jars', name: 'Ghee and food jars', type: 'PET Jars',
    title: 'PET Jar Manufacturer | Ghee, Pickles & Food',
    heading: 'Wide-mouth PET jars for ghee and food',
    description: 'Compare round and square PET jars for ghee, pickles and powders. See 100 ml, 250 ml and 1 litre formats, neck sizes and weights from Geopacks.',
    summary: 'Check round and square jars for ghee, pickles and powders in three capacities.',
    intro: 'Geopacks manufactures 100 ml and 250 ml round jars and 250 ml and 1 litre square jars. Compare the opening, label surface and shelf footprint when choosing a jar for ghee, pickles or powders.',
    groups: [{ title: 'Round PET jars', rows: roundJarRows }, { title: 'Square PET jars', rows: squareJarRows }],
    tip: 'Share the target fill weight and volume, filling temperature, lid type and seal. If you sell by weight, confirm the actual fill and headspace in a trial.',
    questions: [
      ['Do both 250 ml PET jars use the same lid?', 'Both shapes list a 56 mm neck and weigh 21 g. The lid thread and sealing surface still need checking against the exact jar and liner.'],
      ['Which jar has the widest opening in this range?', 'The 1 litre square jar has the largest listed neck diameter at 83 mm. Ask for the internal opening measurement if you need clearance for a scoop or filling nozzle.'],
      ['Can I use a 1 litre jar for 1 kg of ghee?', 'A litre measures volume and a kilogram measures mass. Check your actual product density, filling temperature and headspace before selecting a jar for a weight declaration.'],
    ],
    related: ['pet-caps-closures', 'custom-pet-bottles'],
  },
  {
    slug: 'pet-preforms', name: 'PET preforms', type: 'PET Preforms',
    title: 'PET Preform Manufacturer in Tamil Nadu | 27 Specs',
    heading: 'PET preforms for bottles and jars',
    description: 'Compare 27 PET preform specifications for water, juice, CSD, ROPP and jars. Check weights and 25–100 mm neck diameters before requesting a quote.',
    summary: 'Choose by weight and neck diameter across water, juice, CSD, ROPP and jar preforms.',
    intro: 'Geopacks supplies PET preforms to businesses that blow bottles and jars on their own lines. Compare the four groups below by application, weight and neck diameter, then check the finish against your mould and closure.',
    groups: preformGroups,
    tip: 'Send the preform weight, neck drawing or finish code, target bottle size, machine model and order quantity. Include a current sample reference if available.',
    questions: [
      ['What 28 mm water preforms are listed?', 'The 28 mm Alaska range includes 13 g, 19.60 g, 34 g and 38 g preforms. The 110 g Alaska option has a 46 mm neck.'],
      ['What does ROPP mean?', 'ROPP means roll-on pilfer-proof. Our ROPP group includes preforms with 25 mm, 28 mm and 30 mm neck diameters. Specify the closure and thread profile when requesting a match.'],
      ['How do I select a preform for a new jar?', 'Start with the target jar shape, mould, closure and neck finish. The jar preform range spans 38 mm to 100 mm neck diameters. Confirm machine compatibility and run a trial before committing to volume.'],
    ],
    related: ['pet-water-bottles', 'pet-juice-bottles'],
  },
  {
    slug: 'pet-caps-closures', name: 'Caps and closures', type: 'Caps & Closures',
    title: 'Caps & Closures for PET Bottles and Jars',
    heading: 'Caps and closures for PET packaging',
    description: 'Check cap, liner and seal requirements for PET water, juice and oil bottles or food jars. Request a bottle and closure quote from Geopacks in Pollachi.',
    summary: 'Check a closure against your bottle thread, jar opening, liner and seal.',
    intro: 'Geopacks supplies caps and closures for PET bottles and jars. A neck diameter is a starting point. We also need the thread profile, seal and capping method to check compatibility.',
    checklist: [
      ['Water and juice', 'Send the neck finish code, whether the cap needs a tamper band and a photo of the cap underside. Several listed bottles have 28 mm necks.'],
      ['Edible oil', 'Tell us whether you use a pourer, inner plug or liner. Include a sample or drawing of the bottle neck and closure together.'],
      ['Food jars', 'Our finished jars list 38 mm, 56 mm and 83 mm necks. Specify the lid, seal and filling temperature for your product.'],
    ],
    tip: 'Request the cap and container together. If you already have stock of either component, tell us which one must stay the same.',
    questions: [
      ['Will every 28 mm cap fit a 28 mm bottle?', 'No. Neck height, thread pitch and sealing surfaces can vary. Check both drawings and trial the cap on the intended bottle before choosing a closure.'],
      ['Can you quote a cap in a specific colour?', 'Send the colour reference, closure type and quantity. We can check what is available and confirm any custom requirements in the quotation.'],
    ],
    related: ['pet-ghee-jars', 'pet-edible-oil-bottles'],
  },
  {
    slug: 'custom-pet-bottles', name: 'Custom moulding and printing', type: 'Custom Design',
    title: 'Custom PET Bottles, Jar Moulds & Printing',
    heading: 'Custom PET bottles, jars and printing',
    description: 'Plan a custom bottle or jar with Geopacks. Compare standard shapes, new mould requirements, screen printing and offset printing for your packaging.',
    summary: 'Develop a new shape or discuss screen and offset printing on a standard pack.',
    intro: 'Geopacks develops custom PET bottles and jars in Pollachi. Start with the capacity, closure and filling line. We can compare an existing shape with a new mould before you decide how to brand the pack.',
    checklist: [
      ['Choose the shape', 'Send a sketch, sample or dimensioned drawing. Mark the height, width, neck, fill line and any limits imposed by your carton or conveyor.'],
      ['Check the artwork', 'Share the print area, number of colours and artwork size. We review the surface and shape for screen or offset printing.'],
      ['Agree on the trial', 'Confirm the drawing, mould costs, sample arrangements and timing in writing. Check the trial pack on your line before approving a production run.'],
    ],
    tip: 'If only the branding is changing, send your current pack and artwork dimensions. We can check whether a catalogue shape can take the design.',
    questions: [
      ['Do I need a new mould to add my logo?', 'Printing on an existing bottle or jar may be possible without a new mould. A change to the shape or a moulded logo requires a separate tooling review.'],
      ['What affects custom bottle mould cost?', 'The shape, dimensions and tooling needed for production affect the quotation. Provide the drawing, target weight, closure and planned quantity so we can assess the project.'],
      ['Can I ask for a sample before placing a bulk order?', 'Yes. Ask which sample is available for the proposed shape and confirm any charges, courier arrangements and expected dates with us first.'],
    ],
    related: ['pet-edible-oil-bottles', 'pet-ghee-jars'],
  },
];

export const rangeBySlug = Object.fromEntries(ranges.map((range) => [range.slug, range]));

export const allGroups = [
  { title: 'PET bottles', rows: bottleRows },
  { title: 'Round PET jars', rows: roundJarRows },
  { title: 'Square PET jars', rows: squareJarRows },
  ...preformGroups,
];

export function specLabel(row, group) {
  if (row.itemNo) return group + ' · ' + row.name + ' · ' + row.neckDia + ' mm';
  return [row.type, row.capacity, row.weight, row.neck !== '-' && row.neck].filter(Boolean).join(' · ');
}

export const choices = Object.fromEntries(allGroups.flatMap(({ title, rows }) =>
  rows.map((row) => {
    const type = row.itemNo ? 'PET Preforms' : row.type.endsWith('Jar') ? 'PET Jars' : 'PET Bottles';
    return [specLabel(row, title), type];
  })
));

export function quotePath(type, spec = '') {
  const params = new URLSearchParams({ type });
  if (spec) params.set('spec', spec);
  return '/contact?' + params + '#enquiry';
}

export const quoteOptions = {
  ...Object.fromEntries(ranges.map(({ name, type }) => [name, type])),
  ...choices,
};

export function quoteSelection(search) {
  const params = new URLSearchParams(search);
  const type = params.get('type');
  const spec = params.get('spec');
  const productType = Object.values(quoteOptions).includes(type) ? type : '';
  const selectedProduct = spec && Object.hasOwn(quoteOptions, spec) && quoteOptions[spec] === productType ? spec : '';
  return { productType, selectedProduct };
}
