
import { Listing, Neighborhood, Testimonial, TeamMember, Agent } from './types';

const generateImages = (baseId: number) => [
  `https://picsum.photos/1200/800?random=${baseId}`,
  `https://picsum.photos/1200/800?random=${baseId + 100}`,
  `https://picsum.photos/1200/800?random=${baseId + 200}`,
  `https://picsum.photos/1200/800?random=${baseId + 300}`,
  `https://picsum.photos/1200/800?random=${baseId + 400}`,
];

export const ALL_LISTINGS: Listing[] = [
  // BGC
  {
    id: '1',
    title: 'Skyline Penthouse in BGC',
    price: 85000000,
    address: 'Uptown Ritz, Bonifacio Global City',
    locationId: 'bgc',
    category: 'Condo',
    beds: 3,
    baths: 3.5,
    sqft: 280, 
    imageUrl: 'https://picsum.photos/800/600?random=1',
    images: generateImages(1),
    description: 'Experience unparalleled luxury in this sprawling penthouse atop Uptown Ritz. Featuring floor-to-ceiling windows with panoramic views of the BGC skyline, this fully furnished unit offers a bespoke interior design, a private elevator lift, and a wrap-around balcony perfect for entertaining.',
    features: ['Private Elevator', 'Wrap-around Balcony', 'Maids Room', '2 Parking Slots', 'Floor-to-Ceiling Windows'],
    type: 'Sale',
    featured: true,
  },
  {
    id: 'bgc-2',
    title: 'Serendra Garden Loft',
    price: 45000000,
    address: 'Two Serendra, BGC, Taguig',
    locationId: 'bgc',
    category: 'Condo',
    beds: 2,
    baths: 2,
    sqft: 120,
    imageUrl: 'https://picsum.photos/800/600?random=5',
    images: generateImages(5),
    description: 'A rare garden loft unit in Two Serendra. This bi-level residence feels like a townhouse within the city, offering direct access to the lush tropical gardens and swimming pools. Perfect for families who want green space without leaving the convenience of High Street.',
    features: ['Direct Garden Access', 'Loft Type', 'Renovated Kitchen', 'Pet Friendly', 'Resort Amenities'],
    type: 'Sale',
  },
  {
    id: 'bgc-3',
    title: 'High Street South Corporate',
    price: 250000, // Rent price example
    address: 'High Street South, BGC',
    locationId: 'bgc',
    category: 'Condo',
    beds: 1,
    baths: 1,
    sqft: 65,
    imageUrl: 'https://picsum.photos/800/600?random=6',
    images: generateImages(6),
    description: 'Premium office space or residential studio located right in the heart of Bonifacio High Street. Walking distance to top corporate centers and lifestyle hubs.',
    features: ['High Floor', 'Corner Unit', 'Concierge', 'Fiber Internet Ready'],
    type: 'Rent',
  },

  // Alabang
  {
    id: '2',
    title: 'Modern Estate in Ayala Alabang',
    price: 120000000,
    address: 'Madrigal Ave, Ayala Alabang Village',
    locationId: 'alabang',
    category: 'House',
    beds: 5,
    baths: 6,
    sqft: 650, 
    imageUrl: 'https://picsum.photos/800/600?random=2',
    images: generateImages(2),
    description: 'A masterpiece of modern architecture in the prestigious Ayala Alabang Village. This brand new home features an open-concept layout, a lap pool, a home theater, and a automated smart home system. High ceilings and glass walls bring natural light into every corner.',
    features: ['Swimming Pool', 'Smart Home', 'Home Theater', '6-Car Garage', 'Staff Quarters'],
    type: 'Sale',
    featured: true,
  },
  {
    id: 'alabang-2',
    title: 'Minimalist Zen Home',
    price: 95000000,
    address: 'Acacia Avenue, Ayala Alabang',
    locationId: 'alabang',
    category: 'House',
    beds: 4,
    baths: 4,
    sqft: 450,
    imageUrl: 'https://picsum.photos/800/600?random=7',
    images: generateImages(7),
    description: 'Designed for tranquility, this Zen-inspired home utilizes natural wood and stone elements throughout. Features a koi pond, a landscaped courtyard, and spacious bedrooms with en-suite baths.',
    features: ['Koi Pond', 'Landscaped Garden', 'Hardwood Floors', 'Quiet Street'],
    type: 'Sale',
  },
  {
    id: 'alabang-3',
    title: 'Corner Lot Investment',
    price: 60000000,
    address: 'District 4, Ayala Alabang Village',
    locationId: 'alabang',
    category: 'Lot',
    beds: 0,
    baths: 0,
    sqft: 700,
    imageUrl: 'https://picsum.photos/800/600?random=8',
    images: generateImages(8),
    description: 'Prime corner lot located near the Country Club. Regular shape, flat terrain, perfect for building a sprawling family estate.',
    features: ['Corner Lot', 'Near Country Club', 'Flat Terrain', 'Wide Frontage'],
    type: 'Sale',
  },

  // Makati
  {
    id: '3',
    title: 'Luxury Rockwell Unit',
    price: 65000000,
    address: 'Proscenium at Rockwell, Makati City',
    locationId: 'makati',
    category: 'Condo',
    beds: 2,
    baths: 2,
    sqft: 180,
    imageUrl: 'https://picsum.photos/800/600?random=3',
    images: generateImages(3),
    description: 'Live the Rockwell lifestyle in this impeccable 2-bedroom suite at The Proscenium. Designed by world-renowned architect Carlos Ott, this unit features premium finishes, Miele appliances, and access to the exclusive amenities deck.',
    features: ['Miele Appliances', 'River View', 'Library', 'Gym', 'Private Bridgeway to Mall'],
    type: 'Sale',
  },
  {
    id: 'makati-2',
    title: 'Salcedo Village Executive',
    price: 32000000,
    address: 'Three Salcedo Place, Makati',
    locationId: 'makati',
    category: 'Condo',
    beds: 2,
    baths: 2,
    sqft: 140,
    imageUrl: 'https://picsum.photos/800/600?random=9',
    images: generateImages(9),
    description: 'Ideally situated across Salcedo Park, known for its weekend market. This spacious unit offers old-world charm with modern conveniences, perfect for executives working in the CBD.',
    features: ['Park View', 'Balcony', 'Newly Renovated', '24/7 Security'],
    type: 'Sale',
  },
  {
    id: 'makati-3',
    title: 'Dasma Village Mansion',
    price: 350000000,
    address: 'Dasmariñas Village, Makati',
    locationId: 'makati',
    category: 'House',
    beds: 6,
    baths: 7,
    sqft: 900,
    imageUrl: 'https://picsum.photos/800/600?random=14',
    images: generateImages(14),
    description: 'An iconic residence in the most exclusive village in the country. This expansive mansion sits on a double lot and features a grand staircase, a ballroom-sized living area, a commercial-grade kitchen, and a resort-style pool area.',
    features: ['Double Lot', 'Grand Staircase', 'Commercial Kitchen', 'Guard House', 'Pool'],
    type: 'Sale',
    featured: true,
  },

  // Palawan / Cebu
  {
    id: '4',
    title: 'Cliffside Villa in Cebu',
    price: 150000000,
    address: 'Punta Engaño, Mactan, Cebu',
    locationId: 'palawan', // Mapping Cebu to this group ID for now
    category: 'Villa',
    beds: 6,
    baths: 7,
    sqft: 800,
    imageUrl: 'https://picsum.photos/800/600?random=4',
    images: generateImages(4),
    description: 'Perched on a cliff overlooking the Mactan Channel, this architectural marvel offers privacy and breathtaking ocean views. Features an infinity pool, private dock access, and expansive outdoor terraces.',
    features: ['Infinity Pool', 'Ocean View', 'Private Dock', 'Guest House'],
    type: 'Sale',
  },
  {
    id: 'palawan-2',
    title: 'El Nido Beachfront Lot',
    price: 85000000,
    address: 'Nacpan Beach, El Nido, Palawan',
    locationId: 'palawan',
    category: 'Lot',
    beds: 0,
    baths: 0,
    sqft: 2000,
    imageUrl: 'https://picsum.photos/800/600?random=15',
    images: generateImages(15),
    description: 'A rare opportunity to own absolute beachfront property on Nacpan Beach, voted one of the best beaches in the world. Ideal for a boutique luxury resort or a private vacation compound.',
    features: ['Beachfront', 'White Sand', 'Sunset View', 'Tourism Zone'],
    type: 'Sale',
  },
  {
    id: 'palawan-3',
    title: 'Private Island Retreat',
    price: 500000000,
    address: 'Coron, Palawan',
    locationId: 'palawan',
    category: 'Villa',
    beds: 8,
    baths: 10,
    sqft: 1500,
    imageUrl: 'https://picsum.photos/800/600?random=16',
    images: generateImages(16),
    description: 'The ultimate trophy asset. A fully developed private island near Coron with 3 villas, a helipad, desalination plant, and solar power system. Complete privacy and self-sustainability.',
    features: ['Private Island', 'Helipad', 'Solar Powered', 'Staff Village', 'Speedboats included'],
    type: 'Sale',
    featured: true,
  },
];

// For Homepage backward compatibility
export const FEATURED_LISTINGS = ALL_LISTINGS.filter(l => l.featured).slice(0, 4);

export const NEIGHBORHOODS: Neighborhood[] = [
  {
    id: 'bgc',
    name: 'Bonifacio Global City',
    description: 'The cosmopolitan heart of Manila featuring high-street retail and dining.',
    longDescription: 'Bonifacio Global City (BGC) is the financial and lifestyle district of Taguig City. Known for its perfectly planned grid, wide sidewalks, and street art, BGC offers a walkable, modern urban experience comparable to Singapore or New York. It is home to top multinational corporations, international schools, and the country\'s best dining and nightlife.',
    imageUrl: 'https://picsum.photos/600/800?random=10',
    tags: ['Business District', 'Nightlife', 'Walkable'],
    stats: [
      { label: 'Avg Price/sqm', value: '₱350,000' },
      { label: 'Rental Yield', value: '6-8%' },
      { label: 'Lifestyle', value: 'Cosmopolitan' }
    ]
  },
  {
    id: 'makati',
    name: 'Makati CBD',
    description: 'The financial capital, home to premium villages like Forbes Park and Dasmariñas.',
    longDescription: 'Makati is the unrivaled financial capital of the Philippines. It balances the frenetic energy of the Central Business District with the quiet, tree-lined luxury of villages like Forbes Park and Dasmariñas. Rockwell Center, a city-within-a-city, offers exclusive high-rise living with direct access to power plant mall.',
    imageUrl: 'https://picsum.photos/600/800?random=11',
    tags: ['Finance', 'Luxury Villages', 'Shopping'],
    stats: [
      { label: 'Avg Price/sqm', value: '₱320,000' },
      { label: 'Establishments', value: 'AAA Grade' },
      { label: 'Status', value: 'Prestigious' }
    ]
  },
  {
    id: 'alabang',
    name: 'Ayala Alabang',
    description: 'Exclusive, family-oriented village living south of the metro with lush greenery.',
    longDescription: 'Ayala Alabang Village is one of the most sought-after residential subdivisions in the south of Metro Manila. It offers a suburban sanctuary with wide avenues, parks, and its own country club, all while being a stone\'s throw away from the Alabang commercial district. It is the preferred address for families seeking space and privacy.',
    imageUrl: 'https://picsum.photos/600/800?random=12',
    tags: ['Suburban', 'Family Friendly', 'Gated Community'],
    stats: [
      { label: 'Avg Lot Size', value: '500 sqm+' },
      { label: 'Environment', value: 'Green & Quiet' },
      { label: 'Community', value: 'Elite' }
    ]
  },
  {
    id: 'palawan',
    name: 'Palawan & Cebu',
    description: 'World-class island destinations offering pristine beaches and resort-style luxury.',
    longDescription: 'Beyond the metro, the islands of Cebu and Palawan offer investment opportunities in tourism and leisure real estate. From beachfront villas in Mactan to eco-luxury resorts in El Nido, these properties serve as perfect vacation homes or high-yield rental investments catering to the booming tourism sector.',
    imageUrl: 'https://picsum.photos/600/800?random=13',
    tags: ['Beachfront', 'Tourism', 'Vacation Home'],
    stats: [
      { label: 'Tourism Growth', value: '15% YoY' },
      { label: 'Property Type', value: 'Resort/Villa' },
      { label: 'Vibe', value: 'Tropical Luxury' }
    ]
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Maria Santos',
    role: 'Home Buyer',
    content: 'RME Brokerage made finding our condo in BGC seamless. Their knowledge of pre-selling vs. RFO units was invaluable.',
    avatarUrl: 'https://picsum.photos/100/100?random=20',
  },
  {
    id: 't2',
    name: 'Ramon Bautista',
    role: 'Investor',
    content: 'The team provides excellent market analysis. For luxury lots in the south, RME is the only agency I trust.',
    avatarUrl: 'https://picsum.photos/100/100?random=21',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'm1',
    name: 'Rafael M. Elizalde',
    role: 'Founder & Principal Broker',
    bio: 'With over 20 years of experience in the luxury market, Rafael has curated a portfolio of the country’s most exclusive estates.',
    imageUrl: 'https://picsum.photos/400/500?random=30',
  },
  {
    id: 'm2',
    name: 'Victoria Chen',
    role: 'Head of Sales',
    bio: 'Specializing in high-rise developments in BGC and Makati, Victoria brings a sharp investment perspective to every deal.',
    imageUrl: 'https://picsum.photos/400/500?random=31',
  },
  {
    id: 'm3',
    name: 'Miguel De Leon',
    role: 'Senior Consultant',
    bio: 'An expert in Southern Metro Manila villages, Miguel helps families find their forever homes in Alabang and Nuvali.',
    imageUrl: 'https://picsum.photos/400/500?random=32',
  },
];

export const AGENTS: Agent[] = [
  {
    id: 'a1',
    name: 'Sofia Andres',
    role: 'BGC Specialist',
    specialties: ['Luxury Condos', 'Pre-selling'],
    imageUrl: 'https://picsum.photos/400/500?random=50',
    email: 'sofia@rme-brokerage.ph',
    phone: '+63 917 111 2222'
  },
  {
    id: 'a2',
    name: 'Marco Rossi',
    role: 'Commercial Leasing',
    specialties: ['Office Space', 'Retail'],
    imageUrl: 'https://picsum.photos/400/500?random=51',
    email: 'marco@rme-brokerage.ph',
    phone: '+63 917 333 4444'
  },
  {
    id: 'a3',
    name: 'Elena Cruz',
    role: 'Makati Specialist',
    specialties: ['Villages', 'Rockwell'],
    imageUrl: 'https://picsum.photos/400/500?random=52',
    email: 'elena@rme-brokerage.ph',
    phone: '+63 917 555 6666'
  },
  {
    id: 'a4',
    name: 'David Tan',
    role: 'Investment Consultant',
    specialties: ['Land Acquisition', 'ROI Analysis'],
    imageUrl: 'https://picsum.photos/400/500?random=53',
    email: 'david@rme-brokerage.ph',
    phone: '+63 917 777 8888'
  },
  {
    id: 'a5',
    name: 'Isabella Go',
    role: 'South Lead',
    specialties: ['Alabang', 'Nuvali'],
    imageUrl: 'https://picsum.photos/400/500?random=54',
    email: 'isabella@rme-brokerage.ph',
    phone: '+63 917 999 0000'
  },
  {
    id: 'a6',
    name: 'Lucas Sy',
    role: 'Leisure Properties',
    specialties: ['Batangas', 'Palawan'],
    imageUrl: 'https://picsum.photos/400/500?random=55',
    email: 'lucas@rme-brokerage.ph',
    phone: '+63 917 123 1234'
  },
  {
    id: 'a7',
    name: 'Carmela Reyes',
    role: 'Interior Design Liaison',
    specialties: ['Staging', 'Renovations'],
    imageUrl: 'https://picsum.photos/400/500?random=56',
    email: 'carmela@rme-brokerage.ph',
    phone: '+63 917 456 4567'
  },
  {
    id: 'a8',
    name: 'Roberto Lim',
    role: 'Legal Consultant',
    specialties: ['Transfer', 'Title Due Diligence'],
    imageUrl: 'https://picsum.photos/400/500?random=57',
    email: 'roberto@rme-brokerage.ph',
    phone: '+63 917 789 7890'
  }
];

export const NAV_LINKS = [
  { name: 'Prime Listings', href: '/listings' }, 
  { name: 'Locations', href: '/locations' },
  { name: 'List Your Property', href: '/sell' }, 
  { name: 'About RME', href: '/about' }, 
  { name: 'Contact', href: '/contact' }, // Changed to route
];
