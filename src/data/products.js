export const COMPANY_INFO = {
  name: 'DAKSHESH AGROSCIENCES',
  shortName: 'Dakshesh Agrosciences',
  tagline: 'Science in Farming. Excellence in Harvest.',
  brandStatement: 'Bringing the Best of Indian Agriculture to the World.',
  brandMessage: 'DAKSHESH AGROSCIENCES – Connecting Indian Agriculture to Global Markets.',
  location: 'Tamil Nadu, India',
  email: import.meta.env.VITE_CONTACT_EMAIL || '[Your Official Business Email]',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '910000000000',
  whatsappDisplay: import.meta.env.VITE_WHATSAPP_DISPLAY || '[Your Business Contact Number]',
  website: import.meta.env.VITE_WEBSITE_URL || '[Your Website]',
};

export const PRODUCT_CATEGORIES = [
  'All',
  'Fresh Vegetables',
  'Farm Fresh Eggs',
  'Country Chicken Eggs',
  'Agricultural Products',
];

export const INITIAL_PRODUCTS = [
  // Category 1: Fresh Vegetables
  {
    id: 'onion',
    name: 'Onion',
    category: 'Fresh Vegetables',
    description:
      'Sourced from reliable farming networks in Tamil Nadu with careful sorting and grading suited to buyer requirements.',
    image:
      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    category: 'Fresh Vegetables',
    description:
      'Farm-sourced red tomatoes selected for freshness and uniform handling for domestic and international trade enquiries.',
    image:
      'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'green-chilli',
    name: 'Green Chilli',
    category: 'Fresh Vegetables',
    description:
      'Fresh Indian green chillies sourced directly from regional farms with attention to sorting, hygiene and packaging.',
    image:
      'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'drumstick',
    name: 'Drumstick',
    category: 'Fresh Vegetables',
    description:
      'South Indian drumsticks (Moringa pods) sourced from trusted agricultural networks with customized packing options.',
    image:
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'brinjal',
    name: 'Brinjal',
    category: 'Fresh Vegetables',
    description:
      'Fresh brinjal (eggplant) varieties sourced based on buyer preferences, grading standards and export feasibility.',
    image:
      'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'okra',
    name: 'Okra (Ladies Finger)',
    category: 'Fresh Vegetables',
    description:
      'Tender green okra harvested and handled with care to support international buyer quality expectations.',
    image:
      'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bitter-gourd',
    name: 'Bitter Gourd',
    category: 'Fresh Vegetables',
    description:
      'Fresh bitter gourd sourced from Tamil Nadu farmers, prepared according to buyer packaging and handling requests.',
    image:
      'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bottle-gourd',
    name: 'Bottle Gourd',
    category: 'Fresh Vegetables',
    description:
      'Quality bottle gourd sourced through farm-level coordination with a focus on freshness and safe transit packaging.',
    image:
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ridge-gourd',
    name: 'Ridge Gourd',
    category: 'Fresh Vegetables',
    description:
      'Fresh ridge gourd supplied to meet importer, wholesaler and food trading company enquiry specifications.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'drumstick-leaves',
    name: 'Drumstick Leaves',
    category: 'Fresh Vegetables',
    description:
      'Fresh moringa (drumstick) leaves sourced from regional farms with careful post-harvest handling and packaging.',
    image:
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'moringa-products',
    name: 'Moringa Products',
    category: 'Fresh Vegetables',
    description:
      'Sourcing opportunities for moringa-based agricultural products tailored to international buyer requirements.',
    image:
      'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=900&q=80',
  },

  // Category 2: Farm Fresh Eggs
  {
    id: 'farm-fresh-eggs',
    name: 'Farm Fresh Eggs',
    category: 'Farm Fresh Eggs',
    description:
      'We focus on supplying quality farm fresh eggs with proper handling, grading and packaging requirements.',
    image:
      'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=80',
  },

  // Category 3: Country Chicken Eggs
  {
    id: 'country-chicken-eggs',
    name: 'Country Chicken Eggs',
    category: 'Country Chicken Eggs',
    description:
      'We are developing supply opportunities for country chicken eggs (Native / Desi Chicken Eggs), targeting buyers interested in traditional poultry products.',
    image:
      'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=80',
  },

  // Category 4: Agricultural Products
  {
    id: 'agricultural-products',
    name: 'Agricultural Products',
    category: 'Agricultural Products',
    description:
      'We also explore opportunities in sourcing and supplying other agricultural products based on international market demand.',
    image:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
  },
];

export const BUSINESS_FOCUS_ITEMS = [
  {
    title: 'Fresh Vegetables',
    description:
      'Farm-sourced South Indian vegetables including onion, tomato, green chilli, drumstick, okra, gourds and moringa leaves.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
    category: 'Fresh Vegetables',
  },
  {
    title: 'Farm Fresh Eggs',
    description:
      'Quality-focused farm fresh egg sourcing with proper handling, grading and buyer-aligned packaging requirements.',
    image:
      'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=900&q=80',
    category: 'Farm Fresh Eggs',
  },
  {
    title: 'Country Chicken Eggs',
    description:
      'Developing supply opportunities for native / desi chicken eggs for buyers interested in traditional poultry products.',
    image:
      'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=80',
    category: 'Country Chicken Eggs',
  },
  {
    title: 'Agricultural Produce',
    description:
      'Flexible sourcing and supply of additional agricultural commodities driven by international market demand.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    category: 'Agricultural Products',
  },
  {
    title: 'Customized Agro Export Solutions',
    description:
      'Buyer-specific sourcing, packaging coordination and responsive enquiry support tailored to trade regulations.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
    category: 'All',
  },
];

export const PURCHASE_FREQUENCIES = [
  'One-time purchase',
  'Weekly',
  'Monthly',
  'Quarterly',
  'Long-term supply',
];

export const ENQUIRY_PRODUCT_OPTIONS = INITIAL_PRODUCTS.map((p) => p.name);
