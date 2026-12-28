export interface Model {
  slug: string;
  name: string;
  group: string;
  length: string;
  beam: string;
  payload: string;
  image: string;
  gallery: string[];
  intro: string;
  specs: [string, string][];
  features: { title: string; text: string }[];
}

export const modelGroups = [
  '7.9m/26ft – 9m/30ft landing craft',
  '10m/33ft – 12m/39ft landing craft',
  '14m/46ft – 15m/49ft landing craft',
  '18m/59ft – 21m/69ft landing craft',
];

export const models: Model[] = [
  {
    slug: '7-9m-landing-craft',
    name: '7.9m Landing Craft',
    group: modelGroups[0],
    length: '7.9m/26ft',
    beam: '2.45m/8ft',
    payload: '1 ton',
    image: '7.9m-26ft-aluminum-landing-craft-with-red-wheelhouse-and-deck-davit-on-a-road-trailer.webp',
    gallery: [
      '7.9m-26ft-red-aluminum-landing-craft-with-wheelhouse-afloat-at-the-marina.webp',
      '7.9m-aluminum-landing-craft-with-T-top-bow-ramp-down-on-a-beach.webp',
      'Side-view-of-the-7.9m-landing-craft-with-wheelhouse-and-davit-on-its-trailer.webp',
      'Bow-ramp-and-wheelhouse-of-the-red-7.9m-landing-craft-on-a-trailer.webp',
    ],
    intro: 'Best for light supply runs, aquaculture support and short coastal transfers. This 7.9 m (26 ft) landing craft carries up to 1 ton on a 2.45 m beam, with a 6 mm 5083 marine aluminum bottom, a steering wheelhouse and a wide bow ramp door for easy loading. A 0.35 m draft lets it reach shallow beaches and farm sites that larger boats cannot.',
    specs: [
      ['Length Overall', '7.9m/26ft'], ['Beam', '2.45m/8ft'], ['Depth', '1.4m/4.6ft'],
      ['Draft', '0.35m/1.1ft'], ['Bottom Plate', '6mm'], ['Side Plate', '5mm'],
      ['Transom Plate', '6mm'], ['Outboard Shaft Length', '25 in'], ['Recommended Power', '150 hp'],
      ['Payload', '1 ton'], ['Fuel Tank', '300L/79gal'], ['Warranty', '3 Years'],
    ],
    features: [
      { title: '6 mm 5083 Aluminum Bottom', text: 'The 6 mm marine-grade 5083 aluminum bottom is built for repeated beach landings and daily commercial use.' },
      { title: 'Wide Bow Ramp Door', text: 'The wide bow ramp door lets you load cargo, equipment and passengers straight from the beach, with no dock needed.' },
      { title: 'Steering Wheelhouse', text: 'A steering wheelhouse protects the operator, and the 2.45 m beam keeps the landing craft stable at speed and in choppy water.' },
    ],
  },
  {
    slug: '9m-landing-craft',
    name: '9m Landing Craft',
    group: modelGroups[0],
    length: '9m/30ft',
    beam: '2.45m/8ft',
    payload: '3 tons',
    image: '9m-30ft-turquoise-center-console-landing-craft-with-T-top-bow-ramp-down-on-the-beach.webp',
    gallery: [
      '9m-30ft-center-console-landing-craft-with-T-top-moored-at-a-floating-dock-scaled.webp',
      '9m-aluminum-landing-craft-with-T-top-alongside-a-pier-in-clear-shallow-water.webp',
      'Center-console-and-passenger-seating-on-the-9m-landing-craft.webp',
      '9m-turquoise-landing-craft-with-bow-ramp-lowered-onto-the-beach.webp',
    ],
    intro: 'A versatile 9 m (30 ft) aluminum landing craft with a 3-ton payload, ideal for aquaculture, island supply and passenger transfers. Its shallow draft and wide bow ramp make beach loading simple without harbor infrastructure.',
    specs: [
      ['Length Overall', '9m/30ft'], ['Beam', '2.45m/8ft'], ['Bottom Plate', '6mm'],
      ['Side Plate', '5mm'], ['Recommended Power', '150–250 hp'], ['Payload', '3 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: '3-Ton Payload', text: 'Carry more cargo and equipment on a compact, easy-to-handle 9 m hull.' },
      { title: 'Center Console with T-Top', text: 'A center console and T-top give the operator clear visibility and shade.' },
      { title: 'Bow Ramp Loading', text: 'A lowered bow ramp lets vehicles, cargo and passengers board directly from the shore.' },
    ],
  },
  {
    slug: '10m-landing-craft',
    name: '10m Landing Craft',
    group: modelGroups[1],
    length: '10m/33ft',
    beam: '3m/10ft',
    payload: '4 tons',
    image: '10-2.webp',
    gallery: [
      '10m-black-aluminum-landing-craft-with-cabin-at-a-tropical-beach.webp',
      '10m-landing-craft-with-bow-ramp-lowered-in-shallow-water-at-the-beach.webp',
      'Bow-ramp-of-the-10m-landing-craft-lowered-onto-the-shore-cabin-aft.webp',
      'Twin-outboard-engines-on-the-stern-of-the-black-10m-landing-craft.webp',
    ],
    intro: 'The 10 m (33 ft) landing craft steps up to a 3 m beam and 4-ton payload, suited to cargo and supply runs, construction support and vehicle transport on a shallow-draft aluminum hull.',
    specs: [
      ['Length Overall', '10m/33ft'], ['Beam', '3m/10ft'], ['Bottom Plate', '6mm'],
      ['Side Plate', '5mm'], ['Recommended Power', '200–300 hp'], ['Payload', '4 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: '4-Ton Payload', text: 'A wider 3 m beam carries heavier equipment and a pickup truck with confidence.' },
      { title: 'Twin Outboard Power', text: 'Twin outboards deliver reliable thrust and easy maintenance in shallow water.' },
      { title: 'Optional Enclosed Cabin', text: 'Choose an aft cabin or open layout to match your working conditions.' },
    ],
  },
  {
    slug: '11m-landing-craft',
    name: '11m Landing Craft',
    group: modelGroups[1],
    length: '11m/36ft',
    beam: '4m/13ft',
    payload: '5–6 tons',
    image: '11m-36ft-aluminum-landing-craft-with-wheelhouse-bow-ramp-lowered-at-the-dock.webp',
    gallery: [
      '11m-wide-body-landing-craft-resting-in-shallow-water-with-bow-ramp-raised.webp',
      'Wheelhouse-and-bow-ramp-of-the-11m-landing-craft-in-the-factory.webp',
      'Twin-250-hp-outboard-engines-on-the-11m-landing-crafts-transom.webp',
      '11m-aluminum-landing-craft-with-cabin-on-a-modular-transporter-at-the-port.webp',
    ],
    intro: 'A wide-body 11 m (36 ft) landing craft with a 4 m beam and 5–6 ton payload. Popular for passenger and crew transport, cargo delivery and multi-purpose commercial work.',
    specs: [
      ['Length Overall', '11m/36ft'], ['Beam', '4m/13ft'], ['Bottom Plate', '6mm'],
      ['Side Plate', '5mm'], ['Recommended Power', '2 × 250 hp'], ['Payload', '5–6 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: 'Wide 4 m Beam', text: 'Extra deck width for vehicles, machinery or passenger seating.' },
      { title: '5–6 Ton Payload', text: 'Built for demanding commercial loads without sacrificing shallow-draft access.' },
      { title: 'Wheelhouse & Bow Ramp', text: 'A protected wheelhouse and a sturdy bow ramp for all-weather operations.' },
    ],
  },
  {
    slug: '12m-landing-craft',
    name: '12m Landing Craft',
    group: modelGroups[1],
    length: '12m/39ft',
    beam: '4m/13ft',
    payload: '6 tons',
    image: '12m-39ft-white-aluminum-landing-craft-with-flybridge-on-a-transport-trailer.webp',
    gallery: [
      '12m-flybridge-landing-craft-cruising-in-turquoise-island-waters.webp',
      'Open-deck-and-flybridge-wheelhouse-of-the-12m-landing-craft.webp',
      'Three-outboard-engines-on-the-stern-of-the-12m-landing-craft.webp',
      'Operator-at-the-flybridge-helm-of-a-12m-landing-craft-underway.webp',
    ],
    intro: 'The 12 m (39 ft) model combines a 6-ton payload with an optional flybridge for better visibility. Well suited to construction support, passenger transfer and coastal cargo work.',
    specs: [
      ['Length Overall', '12m/39ft'], ['Beam', '4m/13ft'], ['Bottom Plate', '6mm'],
      ['Side Plate', '5mm'], ['Recommended Power', '3 × 200–250 hp'], ['Payload', '6 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: 'Flybridge Option', text: 'An elevated flybridge gives the operator a clear view over the cargo deck.' },
      { title: '6-Ton Payload', text: 'Open deck space for equipment, vehicles or passenger seating.' },
      { title: 'Triple Outboard Power', text: 'Strong, dependable propulsion for open coastal runs.' },
    ],
  },
  {
    slug: '14m-landing-craft',
    name: '14m Landing Craft',
    group: modelGroups[2],
    length: '14m/46ft',
    beam: '5m/16.4ft',
    payload: '8–10 tons',
    image: '14m-46ft-aluminum-landing-craft-with-flybridge-running-through-breaking-waves.webp',
    gallery: [
      '14m-grey-aluminum-landing-craft-with-flybridge-and-open-deck-near-the-shore-scaled.webp',
      'Open-cargo-deck-of-the-14m-landing-craft-looking-aft-to-the-flybridge-scaled.webp',
      'Anti-slip-checker-plate-deck-of-the-14m-landing-craft-with-flybridge-helm.webp',
      '14m-grey-landing-craft-with-flybridge-cockpit-at-a-harbor-quay.webp',
    ],
    intro: 'A 14 m (46 ft) workhorse with a 5 m beam and 8–10 ton payload, built for construction support, heavy cargo and offshore supply on a rugged 5083 aluminum hull.',
    specs: [
      ['Length Overall', '14m/46ft'], ['Beam', '5m/16.4ft'], ['Bottom Plate', '7mm'],
      ['Side Plate', '6mm'], ['Recommended Power', '2 × 300 hp+'], ['Payload', '8–10 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: '8–10 Ton Payload', text: 'A wide open deck handles excavators, trucks and bulk supplies.' },
      { title: 'Anti-Slip Checker Plate', text: 'A non-slip deck keeps crew and cargo secure in wet conditions.' },
      { title: 'Ocean-Going Capability', text: 'A deeper hull and flybridge handle breaking waves and longer crossings.' },
    ],
  },
  {
    slug: '15m-landing-craft',
    name: '15m Landing Craft',
    group: modelGroups[2],
    length: '15m/49ft',
    beam: '5m/16.4ft',
    payload: '5–10 tons',
    image: '15m-49ft-aluminum-landing-craft-with-cabin-under-construction-in-the-factory.webp',
    gallery: [
      '15m-aluminum-landing-craft-with-full-cabin-nearing-completion-in-the-factory-scaled.webp',
      'Open-bow-and-wide-deck-of-the-15m-landing-craft-viewed-from-the-front.webp',
      'Side-view-of-the-15m-landing-craft-hull-and-cabin-in-the-factory-scaled.webp',
      '15m-aluminum-landing-craft-with-red-trimmed-cabin-in-the-factory-scaled.webp',
    ],
    intro: 'The 15 m (49 ft) landing craft offers a flexible 5–10 ton payload and a fully customizable cabin and deck layout, built to order for cargo, work support and passenger operations.',
    specs: [
      ['Length Overall', '15m/49ft'], ['Beam', '5m/16.4ft'], ['Bottom Plate', '7mm'],
      ['Side Plate', '6mm'], ['Recommended Power', '2 × 300 hp+'], ['Payload', '5–10 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: 'Built to Order', text: 'Hull size, cabin and deck equipment tailored to your job.' },
      { title: 'Wide Bow & Open Deck', text: 'Straightforward loading from beaches, ramps or docks.' },
      { title: 'Marine-Grade 5083', text: 'Corrosion-resistant aluminum for long service life in seawater.' },
    ],
  },
  {
    slug: '18m-landing-craft',
    name: '18m Landing Craft',
    group: modelGroups[3],
    length: '18m/59ft',
    beam: '5m/16.4ft',
    payload: '15 tons',
    image: '18m-59ft-white-aluminum-landing-craft-with-flybridge-cabin-underway.webp',
    gallery: [
      '18m-landing-craft-beached-with-its-wide-bow-ramp-lowered-onto-the-sand-scaled.webp',
      'Anti-slip-open-deck-of-the-18m-landing-craft-under-the-hardtop-frame.webp',
      'Stern-of-the-18m-landing-craft-with-twin-outboard-engines-and-flybridge-cabin-scaled.webp',
      'Deck-level-restroom-and-stairs-to-the-flybridge-on-the-18m-landing-craft-scaled.webp',
    ],
    intro: 'An all-purpose 18 m (59 ft) landing craft with a 15-ton payload, flybridge cabin and a wide bow ramp. Trusted for heavy cargo, construction logistics and long-range coastal operations.',
    specs: [
      ['Length Overall', '18m/59ft'], ['Beam', '5m/16.4ft'], ['Bottom Plate', '7mm'],
      ['Side Plate', '6mm'], ['Recommended Power', '600–1,000 hp'], ['Payload', '15 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: '15-Ton Payload', text: 'One of the most capable models for heavy equipment and vehicles.' },
      { title: 'Flybridge & Restroom', text: 'A two-level cabin with flybridge helm and deck-level restroom.' },
      { title: 'Wide Bow Ramp', text: 'Load and unload straight onto sand or a quay with no crane needed.' },
    ],
  },
  {
    slug: '21m-cargo-landing-craft',
    name: '21m Cargo Landing Craft',
    group: modelGroups[3],
    length: '21m/69ft',
    beam: '5m/16.4ft',
    payload: '20 tons',
    image: '21m-aluminum-landing-craft-cruising-past-a-forested-shore.webp',
    gallery: [
      '21m-landing-craft-carrying-crew-and-equipment-near-the-shoreline-scaled.webp',
      '21m-expedition-landing-craft-with-bow-ramp-raised-in-rough-water.webp',
      'Front-view-of-the-21m-landing-craft-cabin-and-raised-bow-ramp-scaled.webp',
      'Cargo-landing-craft-carrying-an-excavator-on-its-open-deck.webp',
    ],
    intro: 'Our largest cargo platform at 21 m (69 ft), with a 5 m beam, 7 mm bottom plate and up to 20-ton payload. Engineered for heavy construction equipment, bulk cargo and demanding offshore supply routes.',
    specs: [
      ['Length Overall', '21m/69ft'], ['Beam', '5m/16.4ft'], ['Bottom Plate', '7mm'],
      ['Side Plate', '6mm'], ['Recommended Power', '600–1,200 hp'], ['Payload', '20 tons'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: 'Heavy-Duty 7 mm Bottom', text: 'A thicker bottom and side plate for the toughest cargo and sea conditions.' },
      { title: '20-Ton Capacity', text: 'Carry excavators, trucks and large volumes of supply in a single trip.' },
      { title: 'Wheelhouse on Flybridge', text: 'Elevated helm with full navigation, steering and safety equipment.' },
    ],
  },
  {
    slug: '21m-passenger-landing-craft',
    name: '21m Passenger Landing Craft',
    group: modelGroups[3],
    length: '21m/69ft',
    beam: '6m/20ft',
    payload: 'Passenger',
    image: '21m-69ft-aluminum-landing-craft-with-two-deck-cabin-underway-on-a-lake.webp',
    gallery: [
      'Fully-seated-covered-deck-of-the-21m-passenger-landing-craft.webp',
      'Passenger-seating-rows-inside-the-21m-landing-craft.webp',
      'Twin-outboard-engines-powering-the-21m-passenger-landing-craft.webp',
      'Rows-of-passenger-seats-on-the-covered-deck-of-the-21m-landing-craft-scaled.webp',
    ],
    intro: 'A 21 m (69 ft) passenger landing craft on a wide 6 m beam, with a covered deck, rows of passenger seating and direct beach access through the bow ramp — built for tourism, crew transfer and island shuttle services.',
    specs: [
      ['Length Overall', '21m/69ft'], ['Beam', '6m/20ft'], ['Bottom Plate', '7mm'],
      ['Side Plate', '6mm'], ['Recommended Power', '600–1,200 hp'], ['Layout', 'Two-deck cabin'],
      ['Warranty', '3 Years'],
    ],
    features: [
      { title: 'Covered Passenger Deck', text: 'A sheltered deck with rows of seats protects passengers on longer trips.' },
      { title: 'Direct Beach Access', text: 'The bow ramp lets passengers step straight ashore where no pier exists.' },
      { title: 'Wide 6 m Beam', text: 'Extra stability and room for comfortable passenger capacity.' },
    ],
  },
];

export interface Application {
  slug: string;
  title: string;
  image: string;
  intro: string;
  recommended: string;
}

export const applications: Application[] = [
  {
    slug: 'fisheries-and-aquaculture-landing-craft',
    title: 'Fisheries and Aquaculture',
    image: '9m-turquoise-landing-craft-with-bow-ramp-lowered-onto-the-beach.webp',
    intro: 'Shallow-draft aluminum landing craft reach fish farms, coastal sites and island harbors that larger vessels cannot. A wide bow ramp handles crates, feed and equipment directly onto the beach, while 5083 aluminum resists corrosion in saltwater.',
    recommended: '7.9–12 m models',
  },
  {
    slug: 'cargo-and-supply-transport-landing-craft',
    title: 'Cargo & Supply Transport',
    image: 'Cargo-landing-craft-carrying-an-excavator-on-its-open-deck.webp',
    intro: 'Deliver cargo, vehicles and supplies straight to beaches and undeveloped coastlines without a dock. Open decks and payloads from 1 to 20 tons let you match the craft to the job.',
    recommended: '10–21 m models',
  },
  {
    slug: 'construction-and-work-support-landing-craft',
    title: 'Construction & Work Support',
    image: 'grey-landing-craft-with-flybridge-loading-at-a-coastal-construction-site.webp',
    intro: 'Move excavators, crews and building materials to coastal and island construction sites. Anti-slip checker-plate decks and heavy-duty 5083 hulls stand up to daily commercial work.',
    recommended: '14–21 m models',
  },
  {
    slug: 'passenger-and-crew-transfer-landing-craft',
    title: 'Passenger & Crew Transfer',
    image: 'passenger-and-crew-transfer-landing-craft.webp',
    intro: 'Carry passengers and work crews safely between islands, offshore sites and the shore. Options include enclosed cabins, covered seating decks and flybridge helms.',
    recommended: '11 m, 12 m and 21 m models',
  },
  {
    slug: 'emergency-response-and-rescue-landing-craft',
    title: 'Emergency Response & Rescue',
    image: '21m-expedition-landing-craft-with-bow-ramp-raised-in-rough-water.webp',
    intro: 'A shallow draft and beach-ready bow ramp let rescue teams reach affected shorelines quickly, even where ports are damaged or unavailable.',
    recommended: '7.9–10 m models',
  },
  {
    slug: 'multi-purpose-landing-craft',
    title: 'Multi-Purpose Commercial Use',
    image: 'multi-purpose-aluminum-landing-craft-with-two-level-cabin-and-crew-on-deck-underway-on-a-lake.webp',
    intro: 'One hull, many jobs. Deck layouts, cabins and equipment are fully customizable so a single landing craft can serve cargo, passenger and work-support roles across seasons.',
    recommended: 'All models, custom fitted',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'passenger-and-crew-transfer',
    title: 'Aluminum Landing Craft for Passenger and Crew Transfer',
    image: 'passengers-stepping-ashore-from-a-blue-landing-craft-with-sunshade-onto-the-beach.webp',
    excerpt: 'How a shallow-draft aluminum hull gives passengers and crews direct, comfortable beach access without a pier.',
    paragraphs: [
      'Passenger and crew transfer often takes place where there is no harbor or jetty. An aluminum landing craft solves this with a shallow draft and a bow ramp that lowers straight onto the sand, letting people step ashore dry-shod.',
      'Marine-grade 5083 aluminum keeps the hull light, stable and resistant to corrosion, reducing fuel use and maintenance compared with steel. Covered decks, bench or rows of seats, handrails and a sunshade or enclosed cabin can all be tailored to the route.',
      'For crew transfer to construction or offshore sites, the 11 m, 12 m and 21 m models are popular; for island tourism and short shuttle runs, smaller center-console craft offer a practical, cost-effective option.',
    ],
  },
  {
    slug: 'fisheries-and-aquaculture',
    title: 'Aluminum Landing Craft for Fisheries and Aquaculture',
    image: 'unpainted-aluminum-landing-craft-with-wheelhouse-running-at-speed-along-a-forested-coast.webp',
    excerpt: 'Reach farms and coastal sites with a corrosion-resistant, shallow-draft workboat built for daily use.',
    paragraphs: [
      'Aquaculture and fisheries operate in shallow, constantly wet environments where steel hulls corrode quickly. A 5083-H116 marine aluminum hull resists seawater corrosion and needs far less maintenance over its service life.',
      'A draft as shallow as 0.35 m on the 7.9 m model lets the craft approach fish farms, beaches and tidal flats that larger boats cannot reach. The wide bow ramp makes loading feed, crates and nets fast and easy.',
      'With payloads from 1 to 3 tons in the smaller range and fully customizable deck layouts, these landing craft are a durable daily workhorse for aquaculture operations.',
    ],
  },
  {
    slug: 'construction-and-work-support',
    title: 'Aluminum Landing Craft for Construction and Work Support',
    image: 'grey-landing-craft-with-flybridge-loading-at-a-coastal-construction-site.webp',
    excerpt: 'Deliver excavators, materials and crews directly to coastal and island work sites.',
    paragraphs: [
      'Coastal engineering and island construction frequently lack a dock. A landing craft with a wide bow ramp can beach itself and unload machinery straight onto the shore, removing the need for expensive temporary piers.',
      'Models from 14 m to 21 m carry 8 to 20 tons on anti-slip checker-plate decks, enough for excavators, pickup trucks and bulk materials. A flybridge helm gives the operator visibility over the loaded deck.',
      'Every hull is built to CCS standards and ultrasonically tested at critical welds, giving you proven durability for demanding commercial sites.',
    ],
  },
  {
    slug: 'cargo-and-supply-transport',
    title: 'Aluminum Landing Craft for Cargo and Supply Transport',
    image: 'black-aluminum-landing-craft-carrying-a-pickup-truck-on-deck-at-speed.webp',
    excerpt: 'Factory-direct cargo craft from 1 to 20 tons, built to reach shallow beaches without a dock.',
    paragraphs: [
      'For island communities and remote coastal projects, a landing craft is often the only practical way to move vehicles, fuel and supplies. The open deck and bow ramp allow drive-on loading with minimal shore infrastructure.',
      'Payloads range from 1 ton on the 7.9 m model to 20 tons on the 21 m cargo craft, and hull size, deck layout and equipment can be customized to the cargo you carry most.',
      'Built to order from 5083 marine aluminum with CE, SGS and ISO certifications, our landing craft combine factory-direct pricing with a 3-year hull structural warranty.',
    ],
  },
];
