export interface Room {
  id: string;
  name: string;
  tagline: string;
  pricePerNight: number;
  sizeSqFt: number;
  maxOccupancy: string;
  bedType: string;
  description: string;
  longDescription: string;
  features: string[];
  images: string[];
  badge?: string;
}

export interface Review {
  id: string;
  guestName: string;
  location: string;
  category: 'Couples' | 'Family' | 'Business' | 'Solo';
  rating: number;
  date: string;
  quote: string;
  fullReview: string;
  stayedRoom: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: 'Rooms' | 'Property & Ambience' | 'Puducherry Vibe' | 'Amenities';
  aspectRatio: 'aspect-square' | 'aspect-[4/5]' | 'aspect-[16/10]' | 'aspect-[3/4]';
}

export interface Attraction {
  id: string;
  name: string;
  category: 'Heritage' | 'Beach' | 'Shopping' | 'Dining';
  distance: string;
  timeByScooter: string;
  description: string;
  image: string;
}

export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  roomName: string;
  pricePerNight: number;
  totalNights: number;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  needsScooter: boolean;
  needsParking: boolean;
}
