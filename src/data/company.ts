export interface Advantage {
  title: string;
  text: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const productIntroText =
  'Our aluminum landing craft range from 7.9 to 21 m and carry 1 to 30 tons. Choose by the work you do: 7.9–9 m models (1–3 t) suit light supply runs and aquaculture; 10–12 m models (4–6 t) handle island freight and passenger transfers; 14–15 m models (5–10 t) carry vehicles and heavy equipment; and 18–21 m models (15–30 t) serve large-scale logistics and ferry services. Every landing craft is built to order, with a reinforced wide bow for repeated beach landings.';

export const productIntroPoints = [
  'Built to carry cargo, vehicles and passengers.',
  'Maneuverable hulls with flexible deck layouts.',
  'Shallow draft for safe beach landings, even when fully loaded.',
  'Used by island communities and commercial operators in more than 30 countries.',
];

export const advantages: Advantage[] = [
  {
    title: 'Precision Engineering',
    text: 'We design every landing craft in CAD/CAM to CCS standards and ultrasonically test critical welds, because at sea “close enough” is not good enough.',
    image: 'Poseidon-engineers-working-on-landing-craft-designs-at-their-computers.webp',
    alt: 'Poseidon engineers working on landing craft designs at their computers',
  },
  {
    title: 'Master Craftsmanship',
    text: 'Your landing craft is built by our own team of more than 100 certified welders, each with at least five years of experience, for clean, sound welds that stand up to demanding sea conditions.',
    image: 'Welding-aluminum-hull-plates-in-the-Poseidon-factory.webp',
    alt: 'Welding aluminum hull plates in the Poseidon factory',
  },
  {
    title: 'Proven Quality',
    text: 'Every landing craft passes strength, stability and electrical safety tests before it leaves the shipyard, and we use certified aluminum plate and TIG/MIG welding throughout.',
    image: 'Company-employees-accompanied-the-client-during-the-sea-trial-testing-of-the-aluminum-landing-craft.webp',
    alt: 'Company employees accompanied the client during the sea trial testing of the aluminum landing craft',
  },
  {
    title: 'Global Customer Support',
    text: 'We have delivered more than 200 landing craft to over 30 countries, including the United States, Europe and Australia. We can tailor designs and documentation to the rules in your country, and our team supports you from design and shipping through to after-sales service.',
    image: 'Poseidon-Landing-Craft-team-group-photo.webp',
    alt: 'Poseidon Landing Craft team group photo',
  },
];

export const aboutAdvantages: Advantage[] = [
  {
    title: 'Tested Before Delivery',
    text: 'Every landing craft passes hull strength, inclining (stability) and electrical safety tests before delivery. We use only certified aluminum plate, and every hull is TIG and MIG welded.',
    image: 'Poseidon-engineers-working-on-landing-craft-designs-at-their-computers.webp',
    alt: 'Poseidon engineers working on landing craft designs at their computers',
  },
  {
    title: 'Built to CCS Standards',
    text: 'All CAD/CAM nesting and construction drawings follow CCS standards, and cross joints and other critical welds are ultrasonically inspected.',
    image: 'Welding-aluminum-hull-plates-in-the-Poseidon-factory.webp',
    alt: 'Welding aluminum hull plates in the Poseidon factory',
  },
  {
    title: 'Qualified Welders',
    text: 'All of our welders hold welding qualification certificates and have more than five years of hands-on experience.',
    image: 'Company-employees-accompanied-the-client-during-the-sea-trial-testing-of-the-aluminum-landing-craft.webp',
    alt: 'Company employees accompanied the client during the sea trial testing of the aluminum landing craft',
  },
  {
    title: 'After-Sales Support',
    text: 'Every hull is covered by a 3-year structural warranty. Having served customers in Europe, North America and Australia, we provide technical support after delivery and understand local regulatory requirements.',
    image: 'Poseidon-Landing-Craft-team-group-photo.webp',
    alt: 'Poseidon Landing Craft team group photo',
  },
];

export const productAdvantages: Advantage[] = [
  {
    title: 'Custom Design',
    text: 'Our team designs each landing craft around your requirements. Length, beam, deck layout and equipment can all be adjusted across the 7.9–21 m range.',
    image: 'Aluminum-landing-craft-with-wheelhouse-landing-on-a-gravel-beach.webp',
    alt: 'Aluminum landing craft with wheelhouse landing on a gravel beach',
  },
  {
    title: 'Lower Operating Costs',
    text: 'Built from low-maintenance 5083 marine aluminum, these landing craft use about 25% less fuel than comparable steel hulls and cost around 60% less to maintain.',
    image: 'Red-aluminum-landing-craft-with-wheelhouse-and-davit-on-its-trailer.webp',
    alt: 'Red aluminum landing craft with wheelhouse and davit on its trailer',
  },
  {
    title: 'Beach and Shallow-Water Capability',
    text: 'Reinforced 6–7 mm bottom plating and a shallow-V hull let these craft land on beaches and work in shallow water day after day.',
    image: 'Grey-landing-craft-with-flybridge-moored-by-a-waterfront-building.webp',
    alt: 'Grey landing craft with flybridge moored by a waterfront building',
  },
  {
    title: 'Multi-Purpose Configurations',
    text: 'As multi-role platforms, our aluminum landing craft are used for cargo transport, rescue operations, diving support and vehicle transport.',
    image: 'Unpainted-aluminum-landing-craft-with-wheelhouse-on-a-dual-axle-trailer.webp',
    alt: 'Unpainted aluminum landing craft with wheelhouse on a dual-axle trailer',
  },
];

export const certificates: { src: string; alt: string }[] = [
  { src: 'certificate-issued-by-China-Classification-Society-Certification-Co.webp', alt: 'certificate issued by China Classification Society Certification Co.' },
  { src: 'ISO-9001-quality-management-system-certificate-issued-by-China-Classification-Society-Certification-Co.webp', alt: 'ISO 9001 quality management system certificate issued by China Classification Society Certification Co.' },
  { src: 'ISO-9001-quality-management-system-certificate.webp', alt: 'ISO 9001 quality management system certificate' },
  { src: 'quality-management-system-certificate-issued-by-China-Classification-Society-Certification-Co.webp', alt: 'quality management system certificate issued by China Classification Society Certification Co.' },
  { src: 'quality-management-system-certificate.webp', alt: 'quality management system certificate' },
];

export const faqs: FaqItem[] = [
  {
    q: 'How are the landing craft packed for shipping?',
    a: 'Each landing craft is wrapped in protective plastic film for shipping. Crating or other packing to your specifications is available on request.',
  },
  {
    q: 'What are your payment terms?',
    a: 'Payment is by T/T: 30% deposit, 40% once the hull is completed and turned over, and the remaining 30% before delivery. We send you photos of the finished landing craft and its packing before you pay the balance.',
  },
  {
    q: 'Which shipping terms do you offer?',
    a: 'We can quote on EXW, FOB, CFR or CIF terms.',
  },
  {
    q: 'How are the landing craft shipped?',
    a: 'It depends on the size of the landing craft and your destination port. Depending on the model, landing craft travel on flat-rack containers, as break-bulk cargo or on RoRo ships. We recommend the most cost-effective option and can include the freight in a CFR or CIF quote.',
  },
  {
    q: 'What is the lead time?',
    a: 'Delivery normally takes about 120 days after we receive your advance payment. The exact lead time depends on the model, its specification and the number of units ordered.',
  },
  {
    q: 'Do you test every landing craft before delivery?',
    a: 'Yes. Every landing craft passes a leak test before delivery, and all of our models are CE certified. We carry out quality checks at each stage of production and a full final inspection before shipment.',
  },
  {
    q: 'What warranty do you offer?',
    a: 'Every hull comes with a 3-year structural warranty covering material and workmanship defects in the hull structure. Outboard engines, electronics, hydraulic systems and other purchased components are covered by their original manufacturer’s warranty, and we help you with any claims. Full terms are set out in the sales contract.',
  },
  {
    q: 'Can you supply and install outboard engines?',
    a: 'Yes. We can supply and pre-install Yamaha or other outboard brands of your choice.',
  },
  {
    q: 'Can you supply a boat trailer?',
    a: 'Yes. We offer trailers designed to fit our aluminum hulls.',
  },
  {
    q: 'Why work with Poseidon Landing Craft?',
    a: 'We combine consistent build quality with factory-direct pricing, and we treat every customer as a long-term partner, wherever they are. Our design team develops new models every year and can engineer a landing craft around your specific requirements.',
  },
];

export const companyIntroGroups: { title: string; images: { src: string; alt: string }[] }[] = [
  {
    title: 'Trade Shows',
    images: [
      { src: 'Participating-in-Boat-Show.webp', alt: 'Participating in Boat Show' },
      { src: 'Poseidon-Boat-team-beside-an-aluminum-cabin-boat-at-the-South-Korea-Boat-Show.webp', alt: 'Poseidon Boat team beside an aluminum cabin boat at the South Korea Boat Show' },
      { src: 'Meeting-visitors-at-the-Poseidon-Boat-stand-at-the-Dubai-Boat-Show.webp', alt: 'Meeting visitors at the Poseidon Boat stand at the Dubai Boat Show' },
      { src: 'Sanctuary-Cove-International-Boat-Show-in-Australia-where-Poseidon-Boat-exhibited.webp', alt: 'Sanctuary Cove International Boat Show in Australia, where Poseidon Boat exhibited' },
      { src: 'Poseidon-Boat-team-with-overseas-visitors-at-the-Shanghai-Boat-Show.webp', alt: 'Poseidon Boat team with overseas visitors at the Shanghai Boat Show' },
      { src: 'Poseidon-Boat-team-with-visitors-at-the-Malaysia-Boat-Show.webp', alt: 'Poseidon Boat team with visitors at the Malaysia Boat Show' },
    ],
  },
  {
    title: 'Customer Visit',
    images: [
      { src: 'The-client-visited-the-landing-craft-factory.webp', alt: 'The client visited the landing craft factory' },
      { src: 'Group-photo-in-front-of-a-blue-aluminum-hull-during-a-factory-visit-scaled.webp', alt: 'Group photo in front of a blue aluminum hull during a factory visit' },
      { src: 'Poseidon-production-team-in-front-of-an-aluminum-hull-under-construction-scaled.webp', alt: 'Poseidon production team in front of an aluminum hull under construction' },
      { src: 'Factory-visit-beside-a-grey-landing-craft-with-flybridge-scaled.webp', alt: 'Factory visit beside a grey landing craft with flybridge' },
      { src: 'Clients-visiting-a-grey-landing-craft-under-construction-in-the-factory-scaled.webp', alt: 'Clients visiting a grey landing craft under construction in the factory' },
      { src: 'Clients-in-front-of-a-red-aluminum-landing-craft-with-enclosed-cabin-in-the-factory.webp', alt: 'Clients in front of a red aluminum landing craft with enclosed cabin in the factory' },
    ],
  },
  {
    title: 'Customer Feedback',
    images: [
      { src: 'Customer-messages-praising-the-boats-smooth-ride-at-about-70-kmh.webp', alt: "Customer messages praising the boat's smooth ride at about 70 kmh" },
      { src: 'Customer-message-the-boat-handled-heavy-rain-and-bumpy-waves-on-a-long-trip.webp', alt: 'Customer message the boat handled heavy rain and bumpy waves on a long trip' },
      { src: 'Customer-message-the-boat-handled-1.5–2-m-waves-on-the-way-back-from-Puerto-Galera.webp', alt: 'Customer message the boat handled 1.5–2 m waves on the way back from Puerto Galera' },
      { src: 'Customer-feedback-with-photos-after-testing-the-boat-on-a-rough-day.webp', alt: 'Customer feedback with photos after testing the boat on a rough day' },
      { src: 'Customer-message-the-boat-handled-1.5–2-m-waves-on-the-way-back-from-Puerto-Galera.webp', alt: 'Customer message the boat handled 1.5–2 m waves on the way back from Puerto Galera' },
      { src: 'Customer-messages-praising-the-boats-smooth-ride-at-about-70-kmh.webp', alt: "Customer messages praising the boat's smooth ride at about 70 kmh" },
    ],
  },
  {
    title: 'Packaging and Delivery',
    images: [
      { src: 'Aluminum-cabin-boat-strapped-to-a-truck-trailer-at-a-container-yard-for-shipping-scaled.webp', alt: 'Aluminum cabin boat strapped to a truck trailer at a container yard for shipping' },
      { src: 'Blue-aluminum-landing-craft-on-a-triple-axle-boat-trailer-at-a-tropical-waterfront-site-scaled.webp', alt: 'Blue aluminum landing craft on a triple-axle boat trailer at a tropical waterfront site' },
      { src: 'Unpainted-aluminum-landing-craft-with-cabin-loaded-on-a-modular-transporter-at-the-port-scaled.webp', alt: 'Unpainted aluminum landing craft with cabin loaded on a modular transporter at the port' },
      { src: 'White-landing-craft-with-flybridge-loaded-on-a-low-bed-truck-for-delivery-scaled.webp', alt: 'White landing craft with flybridge loaded on a low-bed truck for delivery' },
      { src: 'Grey-landing-craft-with-bow-ramp-on-a-multi-axle-trailer-in-the-factory-ready-for-shipment-scaled.webp', alt: 'Grey landing craft with bow ramp on a multi-axle trailer in the factory, ready for shipment' },
      { src: 'Landing-craft-being-lifted-by-crane-onto-a-low-bed-trailer-for-road-transport-scaled.webp', alt: 'Landing craft being lifted by crane onto a low-bed trailer for road transport' },
    ],
  },
];

export const applicationFeatures = [
  { title: 'Modular Decks', text: 'A customizable deck lets the same landing craft switch quickly between cargo, cabin and machinery layouts as your work changes.' },
  { title: 'Shallow-Water Access', text: 'Its hull form and shallow draft keep the landing craft stable in shallow water, so it works reliably in remote areas without port facilities.' },
  { title: 'Long Service Life', text: '5083 alloy resists corrosion in demanding offshore conditions, keeping maintenance low and service life long.' },
  { title: 'Efficient Logistics', text: 'A lightweight, high-strength aluminum structure combines a high payload with good fuel efficiency on fast coastal runs.' },
];

export const aboutReviews = [
  { text: 'Your boat is very useful in rough seas and very stable in open water. It carries 32 people, including children, and with 12 people on board it is easy to handle even in bad weather. It\'s totally awesome.', author: 'Brisbane, Australia' },
  { text: 'That\'s why I bought a big boat. There are so many boats here that can\'t handle windy conditions and rough waves, unlike yours. I think it\'s perfect for use on the open sea.', author: 'San Francisco, CA' },
  { text: 'So happy with it! From cruising the river to fishing 50 km offshore in 90 m of water, she is performing great. I\'m not an aluminum construction expert in any way, but she seems very solid - built like a tank - and was inspected by a surveyor prior to purchase.', author: 'Melbourne, Australia' },
  { text: 'We experienced heavy rain and bumpy waves, and the boat was really amazing. It\'s perfect for long trips on the open sea.', author: 'Miami, FL' },
  { text: 'I took the boat out on a rough day on purpose to see how it handles, and it went beyond my expectations. A few more electronics to go in over the next couple of weeks.', author: 'Sydney, Australia' },
  { text: 'It\'s a great boat! Thank you very much. It sits really nicely at about 70 km/h and handles like it\'s on rails. Love it.', author: 'Boston, MA' },
  { text: 'That was the day the weather turned nasty. Thanks to the boat, we got home safely in very rough conditions. It\'s given me huge confidence in your boat - I know that no matter what, I\'ll be safe out there.', author: 'Dubai, UAE' },
];

export const experienceText =
  'Poseidon Landing Craft is a specialist manufacturer of aluminum landing craft. We operate from a modern 21,000 m² facility with a skilled team of more than 300 people, including over 100 certified welders. Every landing craft is built to CCS standards, giving you proven durability at factory-direct prices. To date, we have delivered more than 200 landing craft to over 30 countries.';

export const videoId = '2R_AaiJg5Rc';
