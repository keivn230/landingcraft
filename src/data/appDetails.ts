export interface AppDetail {
  image: string;
  imageAlt: string;
  descriptionTitle: string;
  description: string;
  features: { title: string; text: string }[];
  related: string[];
}

export const appDetails: Record<string, AppDetail> = {
  'fisheries-and-aquaculture-landing-craft': {
    image: 'Blue-aluminum-center-console-workboat-with-T-top-running-at-speed.webp',
    imageAlt: 'Blue aluminum center console workboat with T-top running at speed',
    descriptionTitle: 'Landing Craft for Fish and Shellfish Farms',
    description:
      'Built for fisheries and aquaculture, this landing craft is a dependable workhorse for offshore farms. An anti-slip deck and reinforced mounting bases for hydraulic cranes make net-cage work safer and more efficient. The marine-grade 5083 aluminum hull resists salt corrosion, which reduces maintenance and extends service life, and its shallow draft gives easy access to remote aquaculture sites. Recommended models are 7.9 m to 12 m, with optional crane and winch mounts. Tell us about your farm and we will suggest the right layout.',
    features: [
      { title: 'Anti-Slip Working Deck', text: 'Industrial-grade anti-slip surfaces and fast-draining decks help keep crews safe in wet, slippery working conditions.' },
      { title: 'Crane and Winch Mounts', text: 'Reinforced mounting bases and deck structure support hydraulic cranes and winches for handling feed, nets and cages.' },
      { title: 'Corrosion-Resistant Hull', text: 'Marine-grade 5083 aluminum resists corrosion from seawater and fish waste, so the hull lasts for years with minimal maintenance.' },
      { title: 'Access to Remote Sites', text: 'A shallow draft lets the landing craft reach remote farms and beaches easily, making it simple to deliver fish fry, feed and equipment.' },
    ],
    related: ['15m-landing-craft', '21m-passenger-landing-craft', '11m-landing-craft', '14m-landing-craft'],
  },
  'cargo-and-supply-transport-landing-craft': {
    image: 'Cargo-landing-craft-carrying-an-excavator-on-its-open-deck.webp',
    imageAlt: 'Cargo landing craft carrying an excavator on its open deck',
    descriptionTitle: 'Landing Craft for Cargo and Supply Runs',
    description:
      'Designed for coastal logistics, this landing craft combines a spacious open deck with a reinforced bow ramp for fast loading of heavy machinery and vehicles. Its 5083 alloy structure is optimized with finite element analysis (FEA) for high payload efficiency and reliable landings on remote shores without port facilities. Recommended models are 10 m to 21 m, carrying from 4 to 30 tons depending on size.',
    features: [
      { title: 'Heavy-Load Deck', text: 'A spacious deck designed for heavy machinery and a reinforced hull let this landing craft carry large loads efficiently.' },
      { title: 'Fast Loading', text: 'A wide bow ramp, hydraulic on the larger models, allows fast loading and unloading, and the 5083 aluminum construction is built to last.' },
      { title: 'No Port Needed', text: 'The landing craft runs straight onto the shore without needing port facilities, making it well suited to long-range supply runs.' },
      { title: 'Stable for Bulk Cargo', text: 'A modular structure and excellent stability make this range a strong choice for bulk material transport.' },
    ],
    related: ['12m-landing-craft', '11m-landing-craft', '10m-landing-craft', '21m-cargo-landing-craft'],
  },
  'construction-and-work-support-landing-craft': {
    image: 'Aluminum-landing-craft-with-two-deck-cabin-carrying-a-work-crew.webp',
    imageAlt: 'Aluminum landing craft with two-deck cabin carrying a work crew',
    descriptionTitle: 'Landing Craft for Construction and Work Support',
    description:
      'Built as a heavy-duty work platform for marine engineering, this landing craft combines construction and logistics support in one hull. Its reinforced deck takes heavy machinery such as hydraulic cranes, drilling equipment and excavators, and the 5083 marine-grade aluminum hull provides a stable, low-maintenance base for offshore maintenance and coastal construction projects in demanding conditions. Recommended models are 14 m to 21 m, carrying 5 to 20 tons, with crane-ready decks.',
    features: [
      { title: 'Reinforced Deck', text: 'A reinforced deck carries excavators and other heavy, concentrated equipment loads.' },
      { title: 'Crane Base', text: 'A reinforced base for hydraulic cranes and marine winches lets the landing craft double as a construction utility platform.' },
      { title: 'Stable Work Platform', text: 'A wide beam provides the stability needed for precise lifting and offshore construction work.' },
      { title: 'Remote Site Logistics', text: 'As an on-site supply and support platform, the landing craft can be fitted with large fuel and water tanks to support long-term coastal engineering projects.' },
    ],
    related: ['10m-landing-craft', '18m-landing-craft', '15m-landing-craft', '21m-passenger-landing-craft'],
  },
  'passenger-and-crew-transfer-landing-craft': {
    image: '21-meter-approx.-69-foot-landing-craft.webp',
    imageAlt: '21 meter landing craft for passenger and crew transfer',
    descriptionTitle: 'Landing Craft for Passenger and Crew Transfer',
    description:
      'Our passenger and crew transfer landing craft put the safety and comfort of offshore personnel first. A fully enclosed, climate-controlled cabin and ergonomic seating provide a smooth, comfortable ride in choppy conditions. With a fast hull and a shallow draft, they are well suited to inter-island commuting and crew changes for offshore platforms. For crew transfers we recommend the 11 m and 12 m models with enclosed wheelhouses; for ferry services, the 21 m model seats 100 passengers.',
    features: [
      { title: 'Enclosed Safety Cabin', text: 'A climate-controlled cabin and shock-absorbing seats keep offshore personnel safe and comfortable.' },
      { title: 'Twin-Engine Speed', text: 'Twin engines and an efficient hull deliver high speeds, cutting transit times between stations.' },
      { title: 'Side and Bow Boarding', text: 'Secure side boarding doors and a wide bow ramp give passengers more than one way to board, so they can get on and off easily at most shorelines.' },
      { title: 'Radar and AIS Navigation', text: 'Radar and AIS systems support safe navigation at night and in poor visibility.' },
    ],
    related: ['10m-landing-craft', '7-9m-landing-craft', '18m-landing-craft', '21m-cargo-landing-craft'],
  },
  'emergency-response-and-rescue-landing-craft': {
    image: 'Pickup-truck-driving-onto-a-dark-aluminum-landing-craft-at-a-slipway.webp',
    imageAlt: 'Pickup truck driving onto a dark aluminum landing craft at a slipway',
    descriptionTitle: 'Landing Craft for Rescue and Emergency Response',
    description:
      'Designed for fast deployment in critical situations, this rescue landing craft uses a lightweight aluminum hull and shallow draft to reach flooded areas and remote coastlines quickly. A wide bow ramp makes stretcher transfers and personnel recovery easy, and the craft can serve as a mobile command and operations platform for firefighting and search-and-rescue missions. The 7.9 m to 10 m models are best for fast response, and larger models can carry vehicles and relief supplies.',
    features: [
      { title: 'Rapid Deployment Hull', text: 'A lightweight, fast hull gets rescue teams into shallow flood zones quickly.' },
      { title: 'Wide Bow Ramp', text: 'A wide bow ramp, hydraulic on the larger models, makes it easy to load stretchers and emergency vehicles on most beaches.' },
      { title: 'Modular Rescue Deck', text: 'Modular deck space can be set up for medical equipment, fire pumps and rescue teams, turning the landing craft into a mobile support platform in a crisis.' },
      { title: 'Light Hull, High Payload', text: 'A high-strength aluminum structure keeps the hull light while leaving plenty of payload for rescue teams and supplies, so help reaches the scene quickly.' },
    ],
    related: ['7-9m-landing-craft', '11m-landing-craft', '21m-passenger-landing-craft', '10m-landing-craft'],
  },
  'multi-purpose-landing-craft': {
    image: 'Multi-purpose-aluminum-landing-craft-with-flybridge-cabin-underway.webp',
    imageAlt: 'Multi-purpose aluminum landing craft with flybridge cabin underway',
    descriptionTitle: 'One Landing Craft for Many Jobs',
    description:
      'This multi-purpose landing craft offers a flexible deck for a wide range of commercial work. Its modular design converts quickly between cargo, mobile workstation and passenger modes. Built for a strong return on investment, it gives charter companies a single, rugged landing craft that adapts to many different jobs. Our 18 m model already works in cargo transport, personnel transfer and diving support, and any model can be configured for your mix of work.',
    features: [
      { title: 'Modular Task Deck', text: 'Modular fixtures let you switch quickly between cargo, cabin and workstation layouts.' },
      { title: 'Low Cost of Ownership', text: 'The 5083 aluminum hull needs little maintenance, lasts for many years and keeps fuel costs down, so the landing craft pays its way across many different jobs.' },
      { title: 'No Port Required', text: 'Reach remote coastlines that conventional boats cannot, and expand the areas you can serve.' },
      { title: 'Twin-Engine Options', text: 'To keep your business running, twin-engine options are available for added redundancy and less downtime.' },
    ],
    related: ['12m-landing-craft', '9m-landing-craft', '10m-landing-craft', '21m-passenger-landing-craft'],
  },
};

export const applicationMenu = [
  { slug: 'fisheries-and-aquaculture-landing-craft', label: 'Fisheries and Aquaculture' },
  { slug: 'cargo-and-supply-transport-landing-craft', label: 'Cargo & Supply Transport' },
  { slug: 'construction-and-work-support-landing-craft', label: 'Construction & Work Support' },
  { slug: 'passenger-and-crew-transfer-landing-craft', label: 'Passenger & Crew Transfer' },
  { slug: 'emergency-response-and-rescue-landing-craft', label: 'Emergency Response & Rescue' },
  { slug: 'multi-purpose-landing-craft', label: 'Multi-Purpose Commercial Use' },
];
