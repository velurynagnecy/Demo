import { Room, Review, ExperienceItem, GalleryImage, Attraction } from '../types';

export const HOTEL_INFO = {
  name: 'TS Grand',
  tagline: 'Modern luxury nestled in the quiet heart of Puducherry.',
  locationName: 'Puducherry (Pondicherry), India',
  address: 'No. 12, Maraimalai Adigal Salai, Near Providence Mall, Puducherry - 605001',
  phone: '+91 413 222 7700',
  phoneDisplay: '+91 (0413) 222-7700',
  whatsapp: '+91 98423 88100',
  email: 'reservations@tsgrandhotel.com',
  coordinates: { lat: 11.934, lng: 79.825 },
  checkInTime: '02:00 PM',
  checkOutTime: '11:00 AM',
};

export const ROOMS_DATA: Room[] = [
  {
    id: 'deluxe-king',
    name: 'Deluxe King Sanctuary',
    tagline: 'A quiet haven of natural teak, crisp linens, and serene acoustic insulation.',
    pricePerNight: 4200,
    sizeSqFt: 360,
    maxOccupancy: '2 Adults, 1 Child',
    bedType: 'Custom King Plush Mattress',
    badge: 'Guest Favorite',
    description: 'Designed for discerning travelers seeking stillness after exploring White Town.',
    longDescription: 'Each Deluxe King Sanctuary is calibrated for pure rest. Featuring double-glazed soundproof windows, custom-built teak cabinetry, 400-thread-count Egyptian cotton linens, and a rain shower crafted from South Indian granite. Natural warm daylight streams through sheer linen drapes every morning.',
    features: [
      'Soundproof double-glazed windows',
      'Ultra-silent inverter air conditioning',
      'Rainfall shower with forest essential amenities',
      'Dedicated ergonomic work desk & high-speed Wi-Fi',
      '55-inch Smart 4K TV with streaming apps',
      'In-room electric kettle with artisan tea & coffee selection',
      'Daily complimentary bottled mineral water'
    ],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop'
    ]
  },
  {
    id: 'executive-suite',
    name: 'Grand Executive Suite',
    tagline: 'Expansive living spaces infused with subtle modern luxury and warm sunlight.',
    pricePerNight: 6500,
    sizeSqFt: 520,
    maxOccupancy: '3 Adults, 1 Child',
    bedType: 'Super King Bed + Daybed Lounge',
    badge: 'Business & Luxury',
    description: 'Spacious dual-zone suite with a separate seating lounge and panoramic city views.',
    longDescription: 'The Grand Executive Suite offers an elevated residential experience. Complete with an architectural lounge area, marble bathroom with dual vanities, walk-in rainfall glass chamber, and an artisan espresso machine for calm morning thoughts before heading to Rock Beach.',
    features: [
      'Dual-zone layout with lounge seating',
      'Artisan Nespresso coffee workstation',
      'Italian marble bathroom with oversized rain shower',
      'Spacious luggage area & built-in teak wardrobe',
      'High-speed fiber-optic Wi-Fi (300 Mbps)',
      'Plush microfiber bathrobes and luxury towels',
      'Nightly turn-down service on request'
    ],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&auto=format&fit=crop'
    ]
  },
  {
    id: 'heritage-family',
    name: 'Heritage Family Pavilion',
    tagline: 'Thoughtfully planned for families who value generous space and total peace of mind.',
    pricePerNight: 7200,
    sizeSqFt: 620,
    maxOccupancy: '4 Adults, 2 Children',
    bedType: '2 King Beds or 1 King + 2 Twin Beds',
    badge: 'Ideal for Families',
    description: 'Generously proportioned family sanctuary with flexible bed configurations and dual bathrooms.',
    longDescription: 'Designed specifically for family journeys in Puducherry. The Heritage Family Pavilion provides two distinct sleeping zones, extensive closet storage, child-safe rounded furniture edges, and an ultra-quiet atmosphere ensuring toddlers and grandparents alike wake up fully rested.',
    features: [
      'Flexible bedding options (2 King or 1 King + 2 Twins)',
      'Dual modern bathrooms with hot rainfall showers',
      'Child-safe layout & blackout curtains',
      'Refrigerator & complimentary cold water bar',
      'Express laundry service assistance',
      'Secure keycard access per room section',
      'Direct ground-level parking access'
    ],
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop'
    ]
  },
  {
    id: 'grand-twin',
    name: 'Grand Twin Studio',
    tagline: 'Refined comfort featuring two separate orthopedic twin beds for work or leisure pairs.',
    pricePerNight: 3900,
    sizeSqFt: 340,
    maxOccupancy: '2 Adults',
    bedType: '2 Premium Single Twin Beds',
    badge: 'Best Value',
    description: 'Clean lines, ergonomic layout, and complete tranquility for friends or business colleagues.',
    longDescription: 'The Grand Twin Studio is engineered for maximum functionality and pristine cleanliness. Enjoy individual reading lamps, multiple universal charging ports, an acoustic timber frame, and effortless proximity to Providence Mall and the French Quarter.',
    features: [
      'Two single orthopedic twin beds',
      'Individual bedside reading lights & USB-C ports',
      'Sleek glass work desk with ambient task lighting',
      'Modern ensuite shower with high-pressure hot water',
      'Daily immaculate room sanitization',
      'Complimentary high-speed Wi-Fi'
    ],
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop'
    ]
  }
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'parking',
    title: 'Huge Private On-Site Parking',
    subtitle: 'Zero stress for your personal vehicle in Puducherry',
    description: 'Unlike cramped heritage lanes in White Town where street parking is stressful or risky, TS Grand features a spacious, gated, multi-car private parking courtyard inside the property with 24/7 security monitoring.',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1600&auto=format&fit=crop',
    tag: 'Exclusive Comfort'
  },
  {
    id: 'location',
    title: 'Minutes from White Town & Rock Beach',
    subtitle: 'The best of Pondicherry at your doorstep',
    description: 'Positioned strategically so you escape the noisy tourist choke points while remaining just a 3 to 5 minute scooter ride from yellow French mustard villas, Promenade Beach, and artisanal bakeries.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1600&auto=format&fit=crop',
    tag: 'Prime Location'
  },
  {
    id: 'scooter',
    title: 'On-Demand Rental Scooter Assistance',
    subtitle: 'Explore the French Quarter with complete freedom',
    description: 'Our front desk arranges pristine gearless scooters delivered directly to the hotel entrance with zero hassle, clear pricing, and helmets provided immediately upon arrival.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1600&auto=format&fit=crop',
    tag: 'Seamless Mobility'
  },
  {
    id: 'cleanliness',
    title: 'Immaculate Standards of Hygiene',
    subtitle: 'Spotless spaces tested and loved by guests',
    description: 'Every corner of TS Grand undergoes detailed hotel-grade housekeeping. From fresh, crisp cotton sheets to sparkling marble bathrooms, our cleanliness is universally highlighted in customer reviews.',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1600&auto=format&fit=crop',
    tag: 'Pristine Standards'
  },
  {
    id: 'hospitality',
    title: 'Warm & Attentive Local Staff',
    subtitle: 'Genuine care that feels like true Indian hospitality',
    description: 'Our team takes pride in thoughtful service — from recommending hidden French cafés to helping families settle in comfortably after long drives from Chennai or Bangalore.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop',
    tag: 'Authentic Care'
  },
  {
    id: 'peace',
    title: 'A Calm & Secure Retreat',
    subtitle: 'Quiet rest for couples, families, and business guests',
    description: 'Tucked into a tranquil pocket near Providence Mall, TS Grand offers acoustic insulation, 24/7 security guard presence, and a calm atmosphere ensuring peaceful nights.',
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1600&auto=format&fit=crop',
    tag: 'Peaceful Living'
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: '1',
    guestName: 'Anand & Divya Krishnan',
    location: 'Bengaluru',
    category: 'Couples',
    rating: 5,
    date: 'February 2026',
    quote: 'Impeccably clean rooms and the easiest parking we experienced in Pondicherry.',
    fullReview: 'We drove down from Bangalore for a weekend getaway. Finding a hotel in Pondicherry with actual secure parking was our top priority. TS Grand exceeded our expectations! The room was spotless, the bed was super comfortable, and White Town was just 4 minutes away on the scooter arranged by the hotel.',
    stayedRoom: 'Deluxe King Sanctuary'
  },
  {
    id: '2',
    guestName: 'Dr. Siddharth Mehta',
    location: 'Chennai',
    category: 'Family',
    rating: 5,
    date: 'January 2026',
    quote: 'Warm hospitality from arrival to departure. Exceptional value for families.',
    fullReview: 'Traveled with my elderly parents and two young kids. The staff went out of their way to make us comfortable, helping with early check-in and arranging extra water bottles without us even asking. Extremely safe environment and quiet surroundings.',
    stayedRoom: 'Heritage Family Pavilion'
  },
  {
    id: '3',
    guestName: 'Priya Mukherjee',
    location: 'Mumbai',
    category: 'Solo',
    rating: 5,
    date: 'March 2026',
    quote: 'Minutes from Puducherry’s attractions with total peace of mind for solo women.',
    fullReview: 'As a solo woman traveler, safety and cleanliness are mandatory. TS Grand felt warm, secure, and modern. The front desk staff arranged a scooter for me in under 10 minutes and gave great cafe recommendations in the French Quarter.',
    stayedRoom: 'Grand Twin Studio'
  },
  {
    id: '4',
    guestName: 'Vikram & Radhika S.',
    location: 'Hyderabad',
    category: 'Couples',
    rating: 5,
    date: 'February 2026',
    quote: 'A new property with high-end feel at a very sensible price point.',
    fullReview: 'The property feels brand new and very well maintained. Air conditioning was totally silent, bathroom fittings felt high-end, and the proximity to Providence Mall made quick shopping effortless. Will definitely return!',
    stayedRoom: 'Grand Executive Suite'
  },
  {
    id: '5',
    guestName: 'Rajesh & Family',
    location: 'Coimbatore',
    category: 'Family',
    rating: 5,
    date: 'December 2025',
    quote: 'Great parking area, extremely clean rooms, and super helpful reception.',
    fullReview: 'We were worried about parking our SUV near White Town after hearing horror stories of narrow lanes. TS Grand has a massive private parking yard. Room was super clean and smelled fresh. Highly recommended!',
    stayedRoom: 'Heritage Family Pavilion'
  },
  {
    id: '6',
    guestName: 'Karthik Raja',
    location: 'Chennai',
    category: 'Business',
    rating: 5,
    date: 'March 2026',
    quote: 'Fast Wi-Fi, peaceful desk area, and seamless check-in. Ideal for work trips.',
    fullReview: 'Stayed for 3 nights on a business project in Puducherry. The Wi-Fi was rock solid, table was comfortable for laptop work, and the hotel was very quiet at night. Excellent service.',
    stayedRoom: 'Deluxe King Sanctuary'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1600&auto=format&fit=crop',
    title: 'Deluxe King Suite Interiors',
    category: 'Rooms',
    aspectRatio: 'aspect-[4/5]'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1600&auto=format&fit=crop',
    title: 'White Town Colonial Bougainvillea Street',
    category: 'Puducherry Vibe',
    aspectRatio: 'aspect-square'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop',
    title: 'Hotel Entrance & Ambient Lobby',
    category: 'Property & Ambience',
    aspectRatio: 'aspect-[16/10]'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop',
    title: 'Grand Executive Suite Lounge',
    category: 'Rooms',
    aspectRatio: 'aspect-[3/4]'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1600&auto=format&fit=crop',
    title: 'Spacious Secure On-Site Private Parking Courtyard',
    category: 'Amenities',
    aspectRatio: 'aspect-[16/10]'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop',
    title: 'Sunrise at Rock Beach Promenade',
    category: 'Puducherry Vibe',
    aspectRatio: 'aspect-[4/5]'
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop',
    title: 'Granite Rain Shower Bathroom Details',
    category: 'Rooms',
    aspectRatio: 'aspect-square'
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1600&auto=format&fit=crop',
    title: 'On-Demand Rental Scooters for Guests',
    category: 'Amenities',
    aspectRatio: 'aspect-[16/10]'
  }
];

export const NEARBY_ATTRACTIONS: Attraction[] = [
  {
    id: 'white-town',
    name: 'White Town (French Quarter)',
    category: 'Heritage',
    distance: '1.2 km',
    timeByScooter: '3-4 mins',
    description: 'Charming French mustard yellow villas, art galleries, cobblestone avenues, and iconic bakeries like Baker Street & Café des Arts.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'rock-beach',
    name: 'Rock Beach & Promenade',
    category: 'Beach',
    distance: '1.5 km',
    timeByScooter: '5 mins',
    description: 'The heartbeat of Puducherry. Car-free sea breeze promenade ideal for peaceful morning strolls or evening sea gazing.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'providence-mall',
    name: 'Providence Mall & Dining',
    category: 'Shopping',
    distance: '300 meters',
    timeByScooter: '2 mins walk',
    description: 'Puducherry’s premier shopping and cinema mall, just a short peaceful walk from the hotel entrance for snacks and essentials.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'aurobindo-ashram',
    name: 'Sri Aurobindo Ashram',
    category: 'Heritage',
    distance: '1.4 km',
    timeByScooter: '4 mins',
    description: 'A serene spiritual haven surrounded by lush green foliage and quiet meditation spaces.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'auroville',
    name: 'Auroville & Matrimandir',
    category: 'Heritage',
    distance: '11 km',
    timeByScooter: '20 mins',
    description: 'Experimental international township focused on sustainable living, organic cafes, and the golden Matrimandir dome.',
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1600&auto=format&fit=crop'
  }
];
