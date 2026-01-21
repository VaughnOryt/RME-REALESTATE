

export interface Listing {
  id: string;
  title: string;
  price: number;
  address: string;
  locationId: string; // 'bgc', 'makati', 'alabang', 'palawan'
  category: string;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  images?: string[]; // Array of additional photos
  description?: string; // Full property description
  features?: string[]; // Amenities list
  type: 'Sale' | 'Rent'; // Transaction type
  featured?: boolean;
}

export interface Neighborhood {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  imageUrl: string;
  tags?: string[];
  stats?: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface AgentStats {
  views: number;
  leads: number;
  sales: number;
}

export interface Lead {
  id: string;
  agentId: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  message?: string;
  status: 'new' | 'contacted' | 'sold' | 'lost';
  timestamp: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  imageUrl: string;
  email: string;
  phone: string;
  stats?: AgentStats;
}

// Phase 2: Generic Page Content
export interface PageContent {
  [key: string]: any;
}

// Phase 4: Activity Log
export interface ActivityLogItem {
  id: string;
  action: string;
  description: string;
  timestamp: number;
  type: 'success' | 'info' | 'warning';
}

export interface ListingCategory {
  id: string;
  name: string;
}
