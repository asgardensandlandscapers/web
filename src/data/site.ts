/**
 * CENTRALIZED SITE DATA - A.S. NURSERY & LANDSCAPERS
 * ---------------------------------------------------------------------------
 */

import heroCourtyard from '@/assets/images/hero-courtyard.jpg';
import designAtelier from '@/assets/images/design-atelier.jpg';
import nurserySanctuary from '@/assets/images/nursery-sanctuary.jpg';
import villaGarden from '@/assets/images/villa-garden.jpg';
import waterCourtyard from '@/assets/images/water-courtyard.jpg';
import terraceGarden from '@/assets/images/terrace-garden.jpg';
import step01Visit from '@/assets/images/step-01-visit.jpg';
import step02Design from '@/assets/images/step-02-design.jpg';
import step03Plants from '@/assets/images/step-03-plants.jpg';
import step04Setup from '@/assets/images/step-04-setup.jpg';
import type { ImageMetadata } from 'astro';

export interface NavItem {
  label: string;
  href: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface ServicePillar {
  slug: string;
  index: string;
  title: string;
  shortSummary: string;
  description: string;
  includes: string[];
  idealFor: string;
  image: ImageMetadata;
  imageAlt: string;
  secondaryImage?: ImageMetadata;
  secondaryImageAlt?: string;
}

export interface RegionalProfile {
  region: string;
  citiesCovered: string;
  soilAndClimate: string;
  landscapeApproach: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brandName: 'A.S. Nursery & Landscapers',
  shortName: 'A.S. Nursery',
  tagline: 'Beautiful Gardens, Built From Start to Finish',
  serviceRegionSummary: 'Andhra Pradesh & Telangana',
  metaDefaultDescription:
    'A.S. Nursery & Landscapers handles garden and terrace landscaping, healthy plants supply, drip irrigation systems, and garden maintenance across Andhra Pradesh and Telangana. We visit, measure, design, quote, and build start to finish.',

  contact: {
    whatsappUrl: 'https://walink.me/bkc2qo',
    phoneDisplay: '+91 77025 99102',
    phoneHref: 'tel:+917702599102',
    nurseryAddress: 'Kadiam, near Rajahmundry, Andhra Pradesh',
    serviceRadiusNote: 'On-site visits across Andhra Pradesh & Telangana by appointment.',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ] as NavItem[],

  turnkeyProcess: [
    {
      step: '01',
      title: 'Site Visit & Measurements',
      subtitle: 'We see your space in person first',
      description:
        'Our team visits your property to take exact measurements, check sunlight and shade through the day, look at soil and water drainage, and note water and power points.',
      deliverable: 'Full site measurements & soil check',
    },
    {
      step: '02',
      title: 'Visual Garden Design & Quote',
      subtitle: 'See how your garden will look before work starts',
      description:
        'Using your site measurements, we create a clear visual design showing where your lawn, stone paths, trees, and plants will go, along with a clear, honest quote.',
      deliverable: 'Visual garden preview & clear quote',
    },
    {
      step: '03',
      title: 'Agreement & Plant Selection',
      subtitle: 'We pick healthy plants and natural stone for your space',
      description:
        'Once we agree on the design and quote, you leave the rest to us. We set aside healthy trees, plants, grass, stone, rich soil, and watering parts for your garden.',
      deliverable: 'Work schedule & reserved plants and materials',
    },
    {
      step: '04',
      title: 'Start-to-Finish Setup',
      subtitle: 'Complete work with nothing for you to manage',
      description:
        'We handle everything on site: preparing the ground, laying stone paths, fitting drip and sprinkler lines, adding fresh soil, planting, and final clean-up. You do not have to chase workers or buy anything yourself.',
      deliverable: 'A finished, green garden ready to enjoy',
    },
  ] as ProcessStage[],

  services: [
    {
      slug: 'garden-terrace-landscaping',
      index: '01',
      title: 'Garden & Terrace Landscaping',
      shortSummary:
        'Complete home gardens, villa lawns, shaded courtyards, and rooftop terrace gardens built from start to finish.',
      description:
        'Whether you have an open villa plot, a central courtyard, or an empty rooftop terrace, we plan the full layout, prepare the ground or waterproofing-safe planter beds, lay natural stone paths, and plant greenery tailored to your sunlight.',
      includes: [
        'On-site measurement & visual garden preview',
        'Ground levelling, rich soil & proper drainage',
        'Natural stone walkways, courtyard corners & seating areas',
        'Waterproof-safe terrace planter beds & lightweight soil mixes',
      ],
      idealFor: 'Homes, villas, courtyards, rooftops & farmhouses',
      image: villaGarden,
      imageAlt:
        'Home villa garden with natural stone terraces, manicured green lawn, layered plants, and warm evening lighting',
      secondaryImage: terraceGarden,
      secondaryImageAlt:
        'Modern rooftop terrace garden with custom timber and stone planters, ornamental grasses, and warm dusk lighting',
    },
    {
      slug: 'plants-supply',
      index: '02',
      title: 'Plants & Lawn Supply',
      shortSummary:
        'Healthy trees, palms, flowering bushes, indoor shade plants, fresh lawn grass, and rich garden soil.',
      description:
        'Every garden lasts longer when it starts with strong, healthy plants suited to local weather. We supply specimen trees, flowering borders, courtyard and indoor plants, fresh grass rolls, organic compost, and planters.',
      includes: [
        'Flowering trees, shade trees & architectural palms',
        'Indoor, balcony & shade-loving foliage plants',
        'Mexican, Korean & Selection-1 lawn grass rolls',
        'Enriched garden soil, cocopeat, compost & terracotta pots',
      ],
      idealFor: 'New gardens, plant replacements & courtyard refreshes',
      image: nurserySanctuary,
      imageAlt:
        'Sunlit plant nursery with healthy monstera, palms, flowering shrubs, and terracotta pots',
    },
    {
      slug: 'drip-irrigation-systems',
      index: '03',
      title: 'Drip Irrigation & Garden Systems',
      shortSummary:
        'Easy drip watering, pop-up lawn sprinklers, proper drainage, and warm outdoor garden lighting.',
      description:
        'Good gardens stay green without wasting water or effort. We install clean drip irrigation for flower beds and pots, pop-up sprinklers for lawns, sub-surface drainage, and low-glare outdoor lighting.',
      includes: [
        'Drip irrigation lines & timers for beds and terrace pots',
        'Pop-up sprinkler coverage for home and villa lawns',
        'Rainwater drainage slopes & root-zone watering',
        'Low-glare warm pathway and tree uplighting',
      ],
      idealFor: 'Low-effort watering, lawns & terrace gardens',
      image: waterCourtyard,
      imageAlt:
        'Shaded stone courtyard with calm water spout, lush ferns, and warm afternoon light',
    },
    {
      slug: 'garden-maintenance',
      index: '04',
      title: 'Garden Maintenance & Care',
      shortSummary:
        'Regular pruning, lawn mowing, soil feeding, pest care, and bringing overgrown gardens back to life.',
      description:
        'Gardens grow best with steady seasonal attention. We provide reliable maintenance for lawns, hedges, terrace planters, and watering lines, as well as complete clean-ups and plant refreshes for older gardens.',
      includes: [
        'Lawn mowing, edging & weed removal',
        'Tree and hedge shaping & seasonal pruning',
        'Organic soil feeding, compost top-ups & safe pest care',
        'Reviving tired, bare, or overgrown gardens',
      ],
      idealFor: 'Homes, apartments, farmhouses & commercial campuses',
      image: heroCourtyard,
      imageAlt:
        'Well-kept contemporary courtyard garden with Plumeria trees, stone walkway, trimmed grasses, and clean reflecting water basin',
    },
  ] as ServicePillar[],

  regionalProfiles: [
    {
      region: 'Hyderabad & Central Telangana',
      citiesCovered: 'Hyderabad, Secunderabad, Shamshabad, Warangal, Karimnagar, Nizamabad',
      soilAndClimate:
        'Rocky granite ground, red soil pockets, strong April to May heat, and heavy monsoon showers.',
      landscapeApproach:
        'Deep soil mixing, heat-tough shade trees, natural stone edging, and drip watering to keep summer moisture steady.',
    },
    {
      region: 'Coastal Andhra Pradesh',
      citiesCovered: 'Visakhapatnam, Kakinada, Rajahmundry, Vijayawada, Guntur, Nellore',
      soilAndClimate:
        'Warm humid air, coastal sea breeze near the shore, rich delta soil, and heavy rain drainage needs.',
      landscapeApproach:
        'Salt-tough palms, sturdy native flowering shrubs, raised drainage beds, and wind-steady tree choices.',
    },
    {
      region: 'Rayalaseema & Southern Uplands',
      citiesCovered: 'Tirupati, Anantapur, Kurnool, Kadapa, Chittoor',
      soilAndClimate:
        'Bright sunny days most of the year, stony sub-soil, and high afternoon warmth in open yards.',
      landscapeApproach:
        'Water-saving grasses, hardy flowering natives, shaded seating pergolas, and mulched soil beds.',
    },
  ] as RegionalProfile[],

  faqs: [
    {
      question: 'How does A.S. Nursery & Landscapers work from start to finish?',
      answer:
        'It takes four simple steps. First, we visit your home or site to check sunlight, soil, and take exact measurements. Second, we show you a visual garden design and give you a clear quote. Third, once we agree on the details, we pick out all the plants, soil, stone, and watering parts. Fourth, our team builds everything from start to finish so you do not need to manage workers or buy anything yourself.',
    },
    {
      question: 'Do I get to see how my garden will look before work starts?',
      answer:
        'Yes. After measuring your space on site, we create a visual preview of the garden layout along with your quote so you can see where the lawn, pathways, trees, and plants go before any work begins.',
    },
    {
      question: 'Do I have to hire separate workers or buy plants and soil myself?',
      answer:
        'No. Once the design and quote are agreed, our team takes care of everything from start to finish: ground work, stonework, drip lines, fresh soil, healthy plants, and final setup.',
    },
    {
      question: 'Do you also handle terrace gardens, drip irrigation, and maintenance?',
      answer:
        'Yes. We design and build both ground gardens and rooftop terrace gardens, supply healthy plants and lawn grass, set up drip irrigation and sprinkler systems, and provide ongoing garden maintenance.',
    },
    {
      question: 'Which areas do you serve in Andhra Pradesh and Telangana?',
      answer:
        'We visit properties and build gardens across Andhra Pradesh and Telangana, including Hyderabad, Vijayawada, Visakhapatnam, Guntur, Warangal, Tirupati, and nearby towns.',
    },
  ] as FaqItem[],

  images: {
    heroCourtyard,
    designAtelier,
    nurserySanctuary,
    villaGarden,
    waterCourtyard,
    terraceGarden,
    step01Visit,
    step02Design,
    step03Plants,
    step04Setup,
  },
};
