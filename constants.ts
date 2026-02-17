import { Persona } from './types';

export const INTEREST_OPTIONS = [
  'History & Culture',
  'Food & Dining',
  'Outdoor Adventure',
  'Shopping',
  'Relaxation',
  'Nightlife',
  'Family Friendly',
  'Art & Design',
  'Nature & Wildlife',
  'Luxury'
];

export const PERSONA_CONFIG = {
  [Persona.INDIVIDUAL]: {
    title: 'Personalized Travel',
    description: 'Perfect for solo travelers, couples, and families planning their next getaway.',
    gradient: 'from-blue-500 to-indigo-600',
    icon: 'Plane'
  },
  [Persona.AGENCY]: {
    title: 'Travel Agency Pro',
    description: 'Streamlined itinerary generation for high-volume client management.',
    gradient: 'from-purple-500 to-pink-600',
    icon: 'Briefcase'
  },
  [Persona.CREATOR]: {
    title: 'Content Creator',
    description: 'Generate engaging travel guides, blog posts, and social media content.',
    gradient: 'from-orange-500 to-rose-600',
    icon: 'PenTool'
  }
};

export const POPULAR_DESTINATIONS_INDIA = [
  {
    id: 'jaipur',
    name: 'Jaipur, Rajasthan',
    tagline: 'The Pink City',
    description: 'A vibrant fusion of old and new. Home to the magnificent Hawa Mahal, Amer Fort, and bustling traditional bazaars filled with colorful textiles.',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=800',
    category: 'Heritage'
  },
  {
    id: 'kerala',
    name: 'Alleppey, Kerala',
    tagline: "God's Own Country",
    description: 'Famous for its serene backwaters, traditional houseboats, and lush emerald landscapes. A perfect retreat for relaxation and nature lovers.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800',
    category: 'Nature'
  },
  {
    id: 'varanasi',
    name: 'Varanasi, Uttar Pradesh',
    tagline: 'The Spiritual Heart',
    description: 'One of the world\'s oldest living cities. Experience the mesmerizing Ganga Aarti at Dashashwamedh Ghat and the labyrinthine spiritual alleys.',
    image: 'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&q=80&w=800',
    category: 'Spiritual'
  },
  {
    id: 'ladakh',
    name: 'Leh-Ladakh',
    tagline: 'Land of High Passes',
    description: 'Stunning high-altitude landscapes, crystal clear lakes like Pangong Tso, and ancient Buddhist monasteries perched on rugged cliffs.',
    image: 'https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&q=80&w=800',
    category: 'Adventure'
  },
  {
    id: 'goa',
    name: 'North Goa',
    tagline: 'Sunshine & Soul',
    description: 'A blend of Portuguese heritage, golden beaches, and vibrant nightlife. Visit historic forts or simply unwind under the palm trees.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800',
    category: 'Beaches'
  },
  {
    id: 'agra',
    name: 'Agra, Uttar Pradesh',
    tagline: 'City of Eternal Love',
    description: 'Home to the Taj Mahal, an ivory-white marble mausoleum and a UNESCO World Heritage site that stands as a symbol of architectural excellence.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800',
    category: 'Architecture'
  }
];